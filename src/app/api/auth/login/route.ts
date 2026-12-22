import { NextRequest, NextResponse } from "next/server";
import { signToken } from "@/lib/auth";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@helpwithmyassignments.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Admin@123456";

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status: 400 });
    }

    if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const token = signToken({ id: 1, email: ADMIN_EMAIL });
    const proto = request.headers.get("x-forwarded-proto") || "";
    const isHttps = proto.includes("https") || request.url.startsWith("https://");

    const response = NextResponse.json({ success: true, email: ADMIN_EMAIL });

    // Cookie name: "admin_token" (underscore) — matches middleware and lib/auth.ts.
    // Set Secure only on HTTPS requests so both Hostinger HTTPS and local HTTP work.
    response.cookies.set("admin_token", token, {
      httpOnly: true,
      secure: isHttps,
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}