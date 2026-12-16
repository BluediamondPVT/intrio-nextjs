import { cacheTag } from "next/cache";
import {
  defaultStudioSettings,
  type StudioSettingsData,
} from "@/data/settings";
import { connectDB } from "@/lib/db";
import { StudioSettingsModel } from "@/models/StudioSettings";

export interface RawStudioSettingsLean {
  brandName?: string;
  email?: string;
  phoneDisplay?: string;
  phoneE164?: string;
  whatsappDigits?: string;
  whatsappPrefill?: string;
  address?: string;
  hours?: string;
  youtubeVideoUrl?: string;
  defaultLeadCountryCode?: string;
  social?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    youtube?: string;
    whatsapp?: string;
  };
}

export function serializeStudioSettings(
  doc?: RawStudioSettingsLean | null
): StudioSettingsData {
  if (!doc) return defaultStudioSettings;
  return {
    brandName: doc.brandName || defaultStudioSettings.brandName,
    email: doc.email || defaultStudioSettings.email,
    phoneDisplay: doc.phoneDisplay || defaultStudioSettings.phoneDisplay,
    phoneE164: doc.phoneE164 || defaultStudioSettings.phoneE164,
    whatsappDigits:
      doc.whatsappDigits || defaultStudioSettings.whatsappDigits,
    whatsappPrefill:
      doc.whatsappPrefill || defaultStudioSettings.whatsappPrefill,
    address: doc.address || defaultStudioSettings.address,
    hours: doc.hours || defaultStudioSettings.hours,
    youtubeVideoUrl:
      doc.youtubeVideoUrl || defaultStudioSettings.youtubeVideoUrl,
    defaultLeadCountryCode:
      doc.defaultLeadCountryCode ??
      defaultStudioSettings.defaultLeadCountryCode,
    social: {
      facebook: doc.social?.facebook ?? defaultStudioSettings.social.facebook,
      twitter: doc.social?.twitter ?? defaultStudioSettings.social.twitter,
      instagram:
        doc.social?.instagram ?? defaultStudioSettings.social.instagram,
      youtube: doc.social?.youtube ?? defaultStudioSettings.social.youtube,
      whatsapp: doc.social?.whatsapp ?? defaultStudioSettings.social.whatsapp,
    },
  };
}

export async function getStudioSettingsCached(): Promise<StudioSettingsData> {
  "use cache";
  cacheTag("settings");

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
    } else if (
      doc.email === "contact@intrio.com" &&
      doc.phoneE164 === "+12125550134"
    ) {
      await StudioSettingsModel.updateOne(
        { key: "default" },
        { $set: defaultStudioSettings }
      ).catch(() => {});
      return defaultStudioSettings;
    }

    return serializeStudioSettings(doc);
  } catch (err) {
    console.error("[settingsRepo] Falling back to default settings:", err);
    return defaultStudioSettings;
  }
}
