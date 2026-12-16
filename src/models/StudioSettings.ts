import { model, models, Schema, type InferSchemaType } from "mongoose";

const StudioSettingsSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: "default" },
    brandName: { type: String, default: "Intrio" },
    email: { type: String, default: "contact@intrio.com" },
    phoneDisplay: { type: String, default: "(212) 555-0134" },
    phoneE164: { type: String, default: "+12125550134" },
    whatsappDigits: { type: String, default: "12125550134" },
    whatsappPrefill: {
      type: String,
      default:
        "Hi Intrio Studio, I would like to discuss an interior design project.",
    },
    address: { type: String, default: "350 5th Ave, New York, NY 10118" },
    hours: { type: String, default: "Monday - Saturday 08.00 - 18.00" },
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
      whatsapp: { type: String, default: "https://wa.me/12125550134" },
    },
  },
  {
    timestamps: true,
  }
);

export type StudioSettingsDocument = InferSchemaType<typeof StudioSettingsSchema>;

export const StudioSettingsModel =
  models.StudioSettings || model("StudioSettings", StudioSettingsSchema);
