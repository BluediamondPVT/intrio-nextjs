import { model, models, Schema, type InferSchemaType } from "mongoose";

const ServiceSolutionSchema = new Schema(
  {
    num: { type: String, required: true },
    title: { type: String, required: true },
    desc: { type: String, default: "" },
  },
  { _id: false }
);

const ServiceSchema = new Schema(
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
    image: { type: String, default: "/images/services/1.webp" },
    landscapeImage: {
      type: String,
      default: "/images/services-landscape/1.webp",
    },
    shortDesc: { type: String, default: "" },
    bannerDesc: { type: String, default: "" },
    whatWeDoHeading: { type: String, default: "" },
    whatWeDoBody: { type: String, default: "" },
    highlights: { type: [String], default: [] },
    solutions: { type: [ServiceSolutionSchema], default: [] },
    whyChooseUs: { type: [String], default: [] },
    showcaseImage: { type: String, default: "/images/misc/l2.webp" },
    metaTitle: { type: String, default: "" },
    metaDescription: { type: String, default: "" },
    published: { type: Boolean, default: true, index: true },
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  }
);

export type ServiceDocument = InferSchemaType<typeof ServiceSchema>;

export const ServiceModel =
  models.Service || model("Service", ServiceSchema);
