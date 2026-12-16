import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { AdminUserModel } from "@/models/AdminUser";

export async function POST(request: Request) {
  try {
    const session = await getServerSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await request.json()) as {
      currentPassword?: string;
      newPassword?: string;
    };

    const currentPassword = body.currentPassword ?? "";
    const newPassword = body.newPassword ?? "";

    if (!currentPassword || !newPassword) {
      return NextResponse.json(
        { error: "Current password and new password are required." },
        { status: 400 }
      );
    }

    if (newPassword.length < 8) {
      return NextResponse.json(
        { error: "New password must be at least 8 characters long." },
        { status: 400 }
      );
    }

    if (currentPassword === newPassword) {
      return NextResponse.json(
        { error: "New password must be different from your current password." },
        { status: 400 }
      );
    }

    await connectDB();

    const user = (await AdminUserModel.findById(session.userId).lean()) as {
      _id: unknown;
      passwordHash: string;
    } | null;

    if (!user) {
      return NextResponse.json(
        { error: "Admin account not found." },
        { status: 404 }
      );
    }

    const matches = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!matches) {
      return NextResponse.json(
        { error: "Current password is incorrect." },
        { status: 401 }
      );
    }

    const nextHash = await bcrypt.hash(newPassword, 10);
    await AdminUserModel.findByIdAndUpdate(session.userId, {
      $set: { passwordHash: nextHash },
    });

    return NextResponse.json({
      ok: true,
      message: "Admin password updated successfully.",
    });
  } catch (err) {
    console.error("[POST /api/auth/change-password]", err);
    return NextResponse.json(
      { error: "Unable to update admin password right now." },
      { status: 500 }
    );
  }
}
