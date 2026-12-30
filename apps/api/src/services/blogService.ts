import { BlogModel } from "../models/Blog.js";

/** Notes for the person who checks a draft. They are not part of the public post. */
const INTERNAL_FIELDS = "-reviewNotes -sensitive -verifiedBy";

export function getPublishedBlog(slug: string) {
  return BlogModel.findOne({ slug, published: true }).select(INTERNAL_FIELDS).lean();
}

export async function listPublishedBlogs(options: { page: number; limit: number; tag?: string }) {
  const page = Math.max(1, Math.floor(options.page));
  const limit = Math.min(500, Math.max(1, Math.floor(options.limit)));
  const filter = { published: true, ...(options.tag ? { tags: options.tag } : {}) };

  const [items, total] = await Promise.all([
    BlogModel.find(filter).select(INTERNAL_FIELDS).sort({ date: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    BlogModel.countDocuments(filter)
  ]);
  return { items, total, page, limit };
}
