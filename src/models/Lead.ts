import { model, models, Schema, type InferSchemaType } from "mongoose";

const LeadReplySchema = new Schema(
  {
    channel: {
      type: String,
      enum: ["whatsapp", "email", "call", "note"],
      required: true,
    },
    text: { type: String, default: "" },
    sentAt: { type: Date, default: () => new Date() },
  },
  { _id: false }
);

const LeadSchema = new Schema(
  {
    visitorId: { type: String, default: "", index: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    source: {
      type: String,
      enum: ["contact", "calculator", "brochure"],
      default: "contact",
    },
    quoteSummary: { type: String, default: "" },
    status: {
      type: String,
      enum: ["new", "contacted", "archived"],
      default: "new",
    },
    emailAlertStatus: {
      type: String,
      enum: ["sent", "skipped", "failed"],
      default: "skipped",
    },
    emailAlertDetail: { type: String, default: "" },
    replies: { type: [LeadReplySchema], default: [] },
  },
  {
    timestamps: true,
  }
);

export type LeadDocument = InferSchemaType<typeof LeadSchema>;

export const LeadModel = models.Lead || model("Lead", LeadSchema);
