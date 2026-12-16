import { model, models, Schema, type InferSchemaType } from "mongoose";

const StudioSettingsSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: "default" },
    brandName: { type: String, default: "Eagle Interior Wala" },
    email: { type: String, default: "contact@eagleinteriorwala.com" },
    phoneDisplay: { type: String, default: "+91 81800 11030" },
    phoneE164: { type: String, default: "+918180011030" },
    whatsappDigits: { type: String, default: "918180011030" },
    whatsappPrefill: {
      type: String,
      default:
        "Hi Eagle Interior Wala Team, I would like to discuss an interior design, flooring, or stretch ceiling project.",
    },
    address: {
      type: String,
      default:
        "Chamunda Complex, Narpoli Gaon, Narpoli, Bhiwandi, Maharashtra 421305",
    },
    hours: { type: String, default: "Monday - Sunday 09.30 - 21.30" },
    youtubeVideoUrl: {
      type: String,
      default: "https://www.youtube.com/watch?v=AwhBTrzzqeg",
    },
    defaultLeadCountryCode: { type: String, default: "91" },
    social: {
      facebook: { type: String, default: "https://facebook.com" },
      twitter: { type: String, default: "https://x.com" },
      instagram: { type: String, default: "https://instagram.com" },
      youtube: { type: String, default: "https://youtube.com" },
      whatsapp: { type: String, default: "https://wa.me/918180011030" },
    },
  },
  {
    timestamps: true,
  }
);

export type StudioSettingsDocument = InferSchemaType<typeof StudioSettingsSchema>;

export const StudioSettingsModel =
  models.StudioSettings || model("StudioSettings", StudioSettingsSchema);
