import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { defaultStudioSettings } from "@/data/settings";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import {
  serializeStudioSettings,
  type RawStudioSettingsLean,
} from "@/lib/settingsRepo";
import { StudioSettingsModel } from "@/models/StudioSettings";

export async function GET() {
  try {
    await connectDB();
    let doc = (await StudioSettingsModel.findOne({
      key: "default",
    }).lean()) as RawStudioSettingsLean | null;

    if (!doc) {
      await StudioSettingsModel.create({
        key: "default",
        ...defaultStudioSettings,
      }).catch(() => {});
      doc = (await StudioSettingsModel.findOne({
        key: "default",
      }).lean()) as RawStudioSettingsLean | null;
    }

    return NextResponse.json({ settings: serializeStudioSettings(doc) });
  } catch (err) {
    console.error("[GET /api/settings]", err);
    return NextResponse.json({ settings: defaultStudioSettings });
  }
}

export async function PATCH(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = token ? await verifySessionToken(token) : null;
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const rawSocial = (body.social ?? {}) as Record<string, unknown>;

    const updates = {
      brandName: String(
        body.brandName ?? defaultStudioSettings.brandName
      ).trim(),
      email: String(body.email ?? defaultStudioSettings.email).trim(),
      phoneDisplay: String(
        body.phoneDisplay ?? defaultStudioSettings.phoneDisplay
      ).trim(),
      phoneE164: String(
        body.phoneE164 ?? defaultStudioSettings.phoneE164
      ).trim(),
      whatsappDigits: String(
        body.whatsappDigits ?? defaultStudioSettings.whatsappDigits
      )
        .replace(/\D/g, "")
        .trim(),
      whatsappPrefill: String(
        body.whatsappPrefill ?? defaultStudioSettings.whatsappPrefill
      ).trim(),
      address: String(body.address ?? defaultStudioSettings.address).trim(),
      hours: String(body.hours ?? defaultStudioSettings.hours).trim(),
      youtubeVideoUrl: String(
        body.youtubeVideoUrl ?? defaultStudioSettings.youtubeVideoUrl
      ).trim(),
      defaultLeadCountryCode: String(
        body.defaultLeadCountryCode ??
          defaultStudioSettings.defaultLeadCountryCode
      )
        .replace(/\D/g, "")
        .trim(),
      social: {
        facebook: String(rawSocial.facebook ?? "").trim(),
        twitter: String(rawSocial.twitter ?? "").trim(),
        instagram: String(rawSocial.instagram ?? "").trim(),
        youtube: String(rawSocial.youtube ?? "").trim(),
        whatsapp: String(rawSocial.whatsapp ?? "").trim(),
      },
    };

    await connectDB();
    const updated = (await StudioSettingsModel.findOneAndUpdate(
      { key: "default" },
      { $set: updates },
      { upsert: true, new: true }
    ).lean()) as RawStudioSettingsLean | null;

    revalidateTag("settings", { expire: 0 });
    revalidatePath("/", "layout");
    revalidatePath("/");
    revalidatePath("/contact");

    return NextResponse.json({ settings: serializeStudioSettings(updated) });
  } catch (err) {
    console.error("[PATCH /api/settings]", err);
    return NextResponse.json(
      { error: "Failed to save studio settings." },
      { status: 500 }
    );
  }
}
