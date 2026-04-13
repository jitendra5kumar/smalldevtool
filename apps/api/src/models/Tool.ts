import { Schema, model } from "mongoose";

const ToolSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    category: { type: String, required: true, index: true },
    usageCount: { type: Number, default: 0, index: true }
  },
  { timestamps: true }
);

ToolSchema.index({ category: 1, usageCount: -1 });

export const ToolModel = model("Tool", ToolSchema);
