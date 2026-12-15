import { model, models, Schema, type InferSchemaType } from "mongoose";

const BlogPrincipleSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    body: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const BlogFaqSchema = new Schema(
  {
    question: { type: String, required: true, trim: true },
    answer: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const BlogPostSchema = new Schema(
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
    excerpt: { type: String, default: "" },
    image: { type: String, default: "/images/blog/1.webp" },
    imageAlt: { type: String, default: "" },
    ogImage: { type: String, default: "" },
    author: { type: String, default: "Intrio Editorial" },
    avatar: { type: String, default: "/images/testimonial/1.webp" },
    date: { type: String, default: "" },
    isoDate: { type: String, default: "" },
    readTime: { type: String, default: "4 min read" },
    tags: { type: [String], default: [] },
    intro: { type: String, default: "" },
    principles: { type: [BlogPrincipleSchema], default: [] },
    faqs: { type: [BlogFaqSchema], default: [] },
    conclusion: { type: String, default: "" },
    published: { type: Boolean, default: true, index: true },
    focusKeyword: { type: String, default: "" },
    metaTitle: { type: String, default: "" },
    metaDescription: { type: String, default: "" },
    canonicalUrl: { type: String, default: "" },
    noIndex: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  }
);

export type BlogPostDocument = InferSchemaType<typeof BlogPostSchema>;

export const BlogPostModel =
  models.BlogPost || model("BlogPost", BlogPostSchema);
