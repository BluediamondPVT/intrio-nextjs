import { model, models, Schema, type InferSchemaType } from "mongoose";

const PageVisitSchema = new Schema(
  {
    visitorId: { type: String, required: true, index: true },
    path: { type: String, required: true, index: true },
    referrer: { type: String, default: "Direct" },
    utmSource: { type: String, default: "" },
    utmMedium: { type: String, default: "" },
    utmCampaign: { type: String, default: "" },
    ip: { type: String, default: "Unknown", index: true },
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
    userAgent: { type: String, default: "" },
    screen: { type: String, default: "" },
    language: { type: String, default: "" },
    dateKey: { type: String, required: true, index: true },
  },
  {
    timestamps: true,
  }
);

PageVisitSchema.index({ dateKey: 1, visitorId: 1 });

export type PageVisitDocument = InferSchemaType<typeof PageVisitSchema>;

export const PageVisitModel =
  models.PageVisit || model("PageVisit", PageVisitSchema);
