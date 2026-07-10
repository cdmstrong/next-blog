import bcrypt from "bcryptjs";
import fs from "fs";
import path from "path";
import crypto from "crypto";

const ADMIN_FILE = path.join(process.cwd(), "data", "admin.json");
const SESSIONS_FILE = path.join(process.cwd(), "data", "sessions.json");
const SALT_ROUNDS = 10;
const SESSION_EXPIRY_MS = 24 * 60 * 60 * 1000; // 24 hours

// --- Admin password storage ---

interface AdminData {
  passwordHash: string;
}

function ensureAdminFile(): AdminData {
  const dir = path.dirname(ADMIN_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(ADMIN_FILE)) {
    // Default password: admin123
    const hash = bcrypt.hashSync("admin123", SALT_ROUNDS);
    const data: AdminData = { passwordHash: hash };
    fs.writeFileSync(ADMIN_FILE, JSON.stringify(data, null, 2), "utf-8");
    return data;
  }
  const raw = fs.readFileSync(ADMIN_FILE, "utf-8");
  return JSON.parse(raw) as AdminData;
}

export function verifyPassword(password: string): boolean {
  const admin = ensureAdminFile();
  return bcrypt.compareSync(password, admin.passwordHash);
}

export function changePassword(oldPassword: string, newPassword: string): { success: boolean; error?: string } {
  if (!verifyPassword(oldPassword)) {
    return { success: false, error: "旧密码错误" };
  }
  if (newPassword.length < 6) {
    return { success: false, error: "新密码至少6个字符" };
  }
  const hash = bcrypt.hashSync(newPassword, SALT_ROUNDS);
  fs.writeFileSync(ADMIN_FILE, JSON.stringify({ passwordHash: hash }, null, 2), "utf-8");
  // Invalidate all existing sessions on password change
  clearAllSessions();
  return { success: true };
}

// --- Session management (server-side, cookie-based) ---

interface Session {
  token: string;
  createdAt: number;
}

function ensureSessionsFile(): Session[] {
  const dir = path.dirname(SESSIONS_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(SESSIONS_FILE)) {
    fs.writeFileSync(SESSIONS_FILE, "[]", "utf-8");
    return [];
  }
  try {
    const raw = fs.readFileSync(SESSIONS_FILE, "utf-8");
    const sessions: Session[] = JSON.parse(raw);
    // Prune expired sessions
    const now = Date.now();
    const active = sessions.filter((s) => now - s.createdAt < SESSION_EXPIRY_MS);
    if (active.length !== sessions.length) {
      fs.writeFileSync(SESSIONS_FILE, JSON.stringify(active, null, 2), "utf-8");
    }
    return active;
  } catch {
    fs.writeFileSync(SESSIONS_FILE, "[]", "utf-8");
    return [];
  }
}

export function createSession(): string {
  const sessions = ensureSessionsFile();
  const token = crypto.randomBytes(32).toString("hex");
  sessions.push({ token, createdAt: Date.now() });
  fs.writeFileSync(SESSIONS_FILE, JSON.stringify(sessions, null, 2), "utf-8");
  return token;
}

export function validateSession(token: string): boolean {
  if (!token) return false;
  const sessions = ensureSessionsFile();
  const now = Date.now();
  return sessions.some((s) => s.token === token && now - s.createdAt < SESSION_EXPIRY_MS);
}

export function destroySession(token: string): void {
  let sessions = ensureSessionsFile();
  sessions = sessions.filter((s) => s.token !== token);
  fs.writeFileSync(SESSIONS_FILE, JSON.stringify(sessions, null, 2), "utf-8");
}

function clearAllSessions(): void {
  fs.writeFileSync(SESSIONS_FILE, "[]", "utf-8");
}

// Cookie helpers for API routes
export const SESSION_COOKIE_NAME = "admin_session";

export function setSessionCookie(token: string): string {
  return `${SESSION_COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${SESSION_EXPIRY_MS / 1000}`;
}

export function clearSessionCookie(): string {
  return `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0`;
}

export function getTokenFromCookie(cookieHeader: string | null): string | null {
  if (!cookieHeader) return null;
  const match = cookieHeader.match(new RegExp(`${SESSION_COOKIE_NAME}=([^;]+)`));
  return match ? match[1] : null;
}

// --- API Key management ---

const API_KEYS_FILE = path.join(process.cwd(), "data", "api-keys.json");

export interface ApiKey {
  key: string;
  name: string;
  createdAt: number;
  lastUsedAt?: number;
}

function ensureApiKeysFile(): ApiKey[] {
  const dir = path.dirname(API_KEYS_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(API_KEYS_FILE)) {
    fs.writeFileSync(API_KEYS_FILE, "[]", "utf-8");
    return [];
  }
  try {
    return JSON.parse(fs.readFileSync(API_KEYS_FILE, "utf-8")) as ApiKey[];
  } catch {
    fs.writeFileSync(API_KEYS_FILE, "[]", "utf-8");
    return [];
  }
}

function writeApiKeys(keys: ApiKey[]): void {
  const dir = path.dirname(API_KEYS_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(API_KEYS_FILE, JSON.stringify(keys, null, 2), "utf-8");
}

export function createApiKey(name: string): ApiKey {
  const keys = ensureApiKeysFile();
  const raw = crypto.randomBytes(32).toString("hex");
  const apiKey: ApiKey = {
    key: `bk_${raw}`,
    name: name.trim() || "Unnamed Key",
    createdAt: Date.now(),
  };
  keys.push(apiKey);
  writeApiKeys(keys);
  return apiKey;
}

export function listApiKeys(): ApiKey[] {
  return ensureApiKeysFile();
}

export function validateApiKey(key: string): boolean {
  if (!key || !key.startsWith("bk_")) return false;
  const keys = ensureApiKeysFile();
  const found = keys.find((k) => k.key === key);
  if (!found) return false;
  found.lastUsedAt = Date.now();
  writeApiKeys(keys);
  return true;
}

export function deleteApiKey(key: string): boolean {
  const keys = ensureApiKeysFile();
  const index = keys.findIndex((k) => k.key === key);
  if (index === -1) return false;
  keys.splice(index, 1);
  writeApiKeys(keys);
  return true;
}

// --- Unified auth check for API routes ---

import { NextRequest, NextResponse } from "next/server";

/**
 * Check if a request is authenticated via:
 * 1. Session cookie (admin_session)
 * 2. X-API-Key header
 * Returns null if authenticated, or a NextResponse with 401 if not.
 */
export function requireAuth(request: NextRequest): NextResponse | null {
  // Try session cookie first
  const cookieToken = getTokenFromCookie(request.headers.get("cookie"));
  if (cookieToken && validateSession(cookieToken)) {
    return null;
  }

  const apiKey = request.headers.get("X-API-Key");
  if (apiKey && validateApiKey(apiKey)) {
    return null;
  }

  return NextResponse.json(
    { error: "未授权访问，请提供有效的 Session Cookie 或 API Key" },
    { status: 401 }
  );
}
