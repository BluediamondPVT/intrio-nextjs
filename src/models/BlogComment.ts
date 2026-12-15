import { model, models, Schema, type InferSchemaType } from "mongoose";

const BlogCommentSchema = new Schema(
  {
    blogSlug: {
      type: String,
      required: true,
      index: true,
      trim: true,
      lowercase: true,
    },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    avatar: { type: String, default: "/images/testimonial/4.webp" },
    text: { type: String, required: true, trim: true },
  },
  {
    timestamps: true,
  }
);

export type BlogCommentDocument = InferSchemaType<typeof BlogCommentSchema>;

export const BlogCommentModel =
  models.BlogComment || model("BlogComment", BlogCommentSchema);
