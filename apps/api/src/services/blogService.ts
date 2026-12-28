import { BlogModel } from "../models/Blog.js";

interface ListOptions {
  publishedOnly?: boolean;
  page?: number;
  limit?: number;
  tag?: string;
}

export async function createBlog(data: Record<string, unknown>) {
  return BlogModel.create(data);
}

export async function updateBlogById(id: string, data: Record<string, unknown>) {
  return BlogModel.findByIdAndUpdate(id, data, { new: true });
}

export async function deleteBlogById(id: string) {
  return BlogModel.findByIdAndDelete(id);
}

export async function getBlogBySlug(slug: string) {
  return BlogModel.findOne({ slug }).lean();
}

export async function getBlogById(id: string) {
  return BlogModel.findById(id).lean();
}

export async function listBlogs(options: ListOptions = {}) {
  const page = Math.max(1, options.page || 1);
  const limit = Math.min(500, Math.max(1, options.limit || 20));

  const filter: Record<string, unknown> = {};
  if (options.publishedOnly) filter.published = true;
  if (options.tag) filter.tags = options.tag;

  const [items, total] = await Promise.all([
    BlogModel.find(filter).sort({ date: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    BlogModel.countDocuments(filter)
  ]);

  return { items, total, page, limit };
}
