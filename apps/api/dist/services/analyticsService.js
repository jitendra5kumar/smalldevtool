import { ToolAnalyticsModel } from "../models/ToolAnalytics.js";
import { ToolModel } from "../models/Tool.js";
export async function trackToolUsage(slug, source, ipHash) {
    await Promise.all([
        ToolAnalyticsModel.create({ slug, source, ipHash }),
        ToolModel.findOneAndUpdate({ slug }, { $inc: { usageCount: 1 }, $setOnInsert: { name: slug, category: "general" } }, { upsert: true, new: true })
    ]);
}
export async function getTrendingTools(limit = 10) {
    return ToolModel.find().sort({ usageCount: -1 }).limit(limit).lean();
}
