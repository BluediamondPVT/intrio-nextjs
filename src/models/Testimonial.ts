import { model, models, Schema, type InferSchemaType } from "mongoose";

const TestimonialSchema = new Schema(
  {
    quote: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    rating: { type: Number, default: 5, min: 1, max: 5 },
    source: {
      type: String,
      enum: ["studio", "google"],
      default: "studio",
    },
    city: { type: String, default: "", trim: true },
    googleReviewUrl: { type: String, default: "", trim: true },
    published: { type: Boolean, default: true, index: true },
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  }
);

export type TestimonialDocument = InferSchemaType<typeof TestimonialSchema>;

export const TestimonialModel =
  models.Testimonial || model("Testimonial", TestimonialSchema);
