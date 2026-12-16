import { model, models, Schema, type InferSchemaType } from "mongoose";

const VisitorProfileSchema = new Schema(
  {
    visitorId: { type: String, required: true, unique: true, index: true },
    visitCount: { type: Number, default: 1 },
    totalPageViews: { type: Number, default: 0 },
    totalEvents: { type: Number, default: 0 },
    totalDurationSec: { type: Number, default: 0 },
    firstSeenAt: { type: Date, default: () => new Date() },
    lastSeenAt: { type: Date, default: () => new Date(), index: true },
    ip: { type: String, default: "127.0.0.1" },
    country: { type: String, default: "Unknown" },
    region: { type: String, default: "" },
    city: { type: String, default: "Unknown" },
    timezone: { type: String, default: "" },
    deviceType: {
      type: String,
      enum: ["Desktop", "Mobile", "Tablet"],
      default: "Desktop",
    },
    browser: { type: String, default: "Other" },
    os: { type: String, default: "Other" },
    screen: { type: String, default: "" },
    language: { type: String, default: "" },
    firstReferrer: { type: String, default: "Direct" },
    lastReferrer: { type: String, default: "Direct" },
    utmSource: { type: String, default: "" },
    utmCampaign: { type: String, default: "" },
    landingPath: { type: String, default: "/" },
    lastPath: { type: String, default: "/" },
    isLead: { type: Boolean, default: false, index: true },
    leadName: { type: String, default: "" },
    leadEmail: { type: String, default: "" },
    leadPhone: { type: String, default: "" },
  },
  {
    timestamps: true,
  }
);

export type VisitorProfileDocument = InferSchemaType<typeof VisitorProfileSchema>;

export const VisitorProfileModel =
  models.VisitorProfile || model("VisitorProfile", VisitorProfileSchema);
