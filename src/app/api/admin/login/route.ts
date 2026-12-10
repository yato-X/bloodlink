import { NextResponse } from "next/server";
import { ADMIN_COOKIE_NAME, generateSessionToken } from "@/lib/admin-auth";

export async function POST(request: Request) {
  try {
    const adminPassword = process.env.ADMIN_PASSWORD;
    const sessionSecret = process.env.SESSION_SECRET;

    if (!adminPassword || !sessionSecret) {
      return NextResponse.json(
        { ok: false, message: "Admin authentication is not configured on the server." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const password = typeof body?.password === "string" ? body.password : "";

    if (password !== adminPassword) {
      // Simple delay on repeated/wrong attempts to prevent brute force
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return NextResponse.json(
        { ok: false, message: "Invalid admin password." },
        { status: 401 }
      );
    }

    const token = generateSessionToken();

    const response = NextResponse.json({ ok: true });
    response.cookies.set({
      name: ADMIN_COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 86400 * 7, // 7 days
    });

    return response;
  } catch (error) {
    console.error("Admin login error:", error);
    return NextResponse.json(
      { ok: false, message: "Server error during login." },
      { status: 500 }
    );
  }
}
