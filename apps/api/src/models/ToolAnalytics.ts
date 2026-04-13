import { Schema, model } from "mongoose";

const ToolAnalyticsSchema = new Schema(
  {
    slug: { type: String, required: true, index: true },
    source: { type: String, default: "direct", index: true },
    ipHash: { type: String, required: true },
    requestedAt: { type: Date, default: Date.now, index: true }
  },
  { timestamps: true }
);

ToolAnalyticsSchema.index({ slug: 1, requestedAt: -1 });
ToolAnalyticsSchema.index({ source: 1, requestedAt: -1 });

export const ToolAnalyticsModel = model("ToolAnalytics", ToolAnalyticsSchema);
