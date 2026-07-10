import { NextRequest, NextResponse } from "next/server";
import {
  changePassword,
  createSession,
  setSessionCookie,
  getTokenFromCookie,
  validateSession,
} from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const cookieHeader = request.headers.get("cookie");
    const token = getTokenFromCookie(cookieHeader);

    if (!token || !validateSession(token)) {
      return NextResponse.json({ error: "未登录" }, { status: 401 });
    }

    const { oldPassword, newPassword } = await request.json();

    if (!oldPassword || !newPassword) {
      return NextResponse.json({ error: "请填写旧密码和新密码" }, { status: 400 });
    }

    const result = changePassword(oldPassword, newPassword);

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    // Password changed — all old sessions invalidated, create new session
    const newToken = createSession();
    const response = NextResponse.json({ success: true });
    response.headers.set("Set-Cookie", setSessionCookie(newToken));
    return response;
  } catch {
    return NextResponse.json({ error: "服务器错误" }, { status: 500 });
  }
}
