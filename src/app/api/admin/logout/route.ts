import { NextRequest, NextResponse } from "next/server";
import {
  getTokenFromCookie,
  validateSession,
  destroySession,
  clearSessionCookie,
} from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const cookieHeader = request.headers.get("cookie");
    const token = getTokenFromCookie(cookieHeader);

    if (token && validateSession(token)) {
      destroySession(token);
    }

    const response = NextResponse.json({ success: true });
    response.headers.set("Set-Cookie", clearSessionCookie());
    return response;
  } catch {
    const response = NextResponse.json({ success: true });
    response.headers.set("Set-Cookie", clearSessionCookie());
    return response;
  }
}
