import { model, models, Schema, type InferSchemaType } from "mongoose";

export type VisitorEventType =
  | "session_start"
  | "page_view"
  | "page_leave"
  | "click"
  | "scroll"
  | "form_start"
  | "form_submit";

const VisitorEventSchema = new Schema(
  {
    visitorId: { type: String, required: true, index: true },
    sessionId: { type: String, required: true, index: true },
    type: {
      type: String,
      enum: [
        "session_start",
        "page_view",
        "page_leave",
        "click",
        "scroll",
        "form_start",
        "form_submit",
      ],
      required: true,
      index: true,
    },
    path: { type: String, required: true, index: true },
    label: { type: String, default: "" },
    target: { type: String, default: "" },
    elementType: { type: String, default: "" },
    depth: { type: Number, default: 0 },
    durationSec: { type: Number, default: 0 },
    referrer: { type: String, default: "" },
    createdAt: {
      type: Date,
      default: () => new Date(),
      index: { expires: 60 * 60 * 24 * 90 }, // Auto-purge raw events after 90 days
    },
  },
  {
    versionKey: false,
  }
);

VisitorEventSchema.index({ visitorId: 1, createdAt: 1 });

export type VisitorEventDocument = InferSchemaType<typeof VisitorEventSchema>;

export const VisitorEventModel =
  models.VisitorEvent || model("VisitorEvent", VisitorEventSchema);
