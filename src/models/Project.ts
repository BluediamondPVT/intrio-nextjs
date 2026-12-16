import { model, models, Schema, type InferSchemaType } from "mongoose";

const ProjectSchema = new Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
      lowercase: true,
    },
    title: { type: String, required: true, trim: true },
    image: { type: String, default: "/images/projects-wide/1.webp" },
    heroImage: { type: String, default: "/images/slider/1.webp" },
    showcaseImage: { type: String, default: "/images/misc/s1.webp" },
    beforeImage: { type: String, default: "" },
    introText: { type: String, default: "" },
    headline: { type: String, default: "" },
    description: { type: String, default: "" },
    location: { type: String, default: "Thane West, Maharashtra" },
    year: { type: String, default: "2026" },
    client: { type: String, default: "Private Residence" },
    budget: { type: String, default: "₹5L - ₹12L" },
    serviceType: { type: String, default: "Residential Interior Design" },
    tags: { type: [String], default: [] },
    gallery: { type: [String], default: [] },
    published: { type: Boolean, default: true, index: true },
    metaTitle: { type: String, default: "" },
    metaDescription: { type: String, default: "" },
  },
  {
    timestamps: true,
  }
);

export type ProjectDocument = InferSchemaType<typeof ProjectSchema>;

export const ProjectModel =
  models.Project || model("Project", ProjectSchema);
