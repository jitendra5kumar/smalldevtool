import { Schema, model } from "mongoose";

const SearchLogSchema = new Schema(
  {
    query: { type: String, required: true, index: true },
    slug: { type: String, required: true, index: true },
    source: { type: String, default: "unknown", index: true }
  },
  { timestamps: true }
);

SearchLogSchema.index({ query: "text" });
SearchLogSchema.index({ createdAt: -1 });

export const SearchLogModel = model("SearchLog", SearchLogSchema);
