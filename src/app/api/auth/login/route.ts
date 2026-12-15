import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { getSessionCookieOptions, signSessionToken } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import { AdminUserModel } from "@/models/AdminUser";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };

    const email = body.email?.trim().toLowerCase();
    const password = body.password ?? "";

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    await connectDB();
    await ensureSeeded();

    const user = (await AdminUserModel.findOne({ email }).lean()) as {
      _id: unknown;
      email: string;
      name: string;
      passwordHash: string;
      role: "admin";
    } | null;

    if (!user) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const sessionPayload = {
      userId: String(user._id),
      email: user.email,
      name: user.name,
      role: user.role,
    };

    const token = await signSessionToken(sessionPayload);
    const response = NextResponse.json({ user: sessionPayload });
    const cookieOpts = getSessionCookieOptions();
    response.cookies.set(cookieOpts.name, token, cookieOpts);

    return response;
  } catch (err) {
    console.error("[POST /api/auth/login]", err);
    return NextResponse.json(
      { error: "Unable to sign in. Check MongoDB connection." },
      { status: 500 }
    );
  }
}
