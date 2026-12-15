import { model, models, Schema, type InferSchemaType } from "mongoose";

const LeadSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ["new", "contacted", "archived"],
      default: "new",
    },
  },
  {
    timestamps: true,
  }
);

export type LeadDocument = InferSchemaType<typeof LeadSchema>;

export const LeadModel = models.Lead || model("Lead", LeadSchema);
