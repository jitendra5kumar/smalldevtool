import { ToolAnalyticsModel } from "../models/ToolAnalytics.js";
import { ToolModel } from "../models/Tool.js";

export async function trackToolUsage(slug: string, source: string, ipHash: string) {
  await Promise.all([
    ToolAnalyticsModel.create({ slug, source, ipHash }),
    ToolModel.updateOne({ slug }, { $inc: { usageCount: 1 }, $setOnInsert: { name: slug, category: "general" } }, { upsert: true })
  ]);
}

/** Most used tools of the last 30 days. All-time totals would keep the same tools on top forever. */
export async function getTrendingTools(limit = 10): Promise<Array<{ slug: string; usageCount: number }>> {
  const since = new Date(Date.now() - 30 * 86_400_000);
  return ToolAnalyticsModel.aggregate([
    { $match: { requestedAt: { $gte: since } } },
    { $group: { _id: "$slug", usageCount: { $sum: 1 } } },
    { $sort: { usageCount: -1, _id: 1 } },
    { $limit: limit },
    { $project: { _id: 0, slug: "$_id", usageCount: 1 } }
  ]);
}
