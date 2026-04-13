import { Schema, model } from "mongoose";

const BlogSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    description: { type: String },
    excerpt: { type: String },
    content: { type: String, required: true },
    author: { type: String, default: "SmallDevTool Team", index: true },
    tags: { type: [String], default: [] },
    featured: { type: Boolean, default: false, index: true },
    published: { type: Boolean, default: true, index: true },
    category: { type: String, index: true },
    image: { type: String },
    seoTitle: { type: String },
    seoDescription: { type: String },
    date: { type: Date, default: Date.now, index: true },
    readTime: { type: String },
    keywords: { type: [String], default: [] }
  },
  { timestamps: true }
);

BlogSchema.index({ category: 1, date: -1 });

export const BlogModel = model("Blog", BlogSchema);
