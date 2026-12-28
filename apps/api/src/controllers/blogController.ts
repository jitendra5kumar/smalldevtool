import { Request, Response } from "express";
import { isAdminRequest } from "../middlewares/adminAuth.js";
import * as blogService from "../services/blogService.js";

/** Lets the CDN answer repeated public reads. Admin responses can contain drafts and are never stored. */
function setBlogCacheHeader(req: Request, res: Response) {
  res.set(
    "Cache-Control",
    req.headers.authorization ? "private, no-store" : "public, max-age=0, s-maxage=300, stale-while-revalidate=3600"
  );
}

export async function listBlogsHandler(req: Request, res: Response) {
  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 20);
  const tag = typeof req.query.tag === "string" ? req.query.tag : undefined;
  // Drafts are only listed for admins.
  const publishedOnly = req.query.published === "true" || !isAdminRequest(req);

  const result = await blogService.listBlogs({ page, limit, tag, publishedOnly });
  setBlogCacheHeader(req, res);
  return res.json(result);
}

export async function getBlogHandler(req: Request, res: Response) {
  const { slug } = req.params as { slug: string };
  const blog = await blogService.getBlogBySlug(slug);
  if (!blog || (blog.published === false && !isAdminRequest(req))) return res.status(404).json({ message: "Blog post not found" });
  setBlogCacheHeader(req, res);
  return res.json(blog);
}

export async function createBlogHandler(req: Request, res: Response) {
  const payload = req.body as Record<string, unknown>;
  if (!payload.title || !payload.slug || !payload.content) {
    return res.status(400).json({ message: "Missing required fields: title, slug, content" });
  }

  const created = await blogService.createBlog(payload);
  return res.status(201).json(created);
}

export async function updateBlogHandler(req: Request, res: Response) {
  const { id } = req.params as { id: string };
  const payload = req.body as Record<string, unknown>;
  const updated = await blogService.updateBlogById(id, payload);
  if (!updated) return res.status(404).json({ message: "Blog post not found" });
  return res.json(updated);
}

export async function deleteBlogHandler(req: Request, res: Response) {
  const { id } = req.params as { id: string };
  const deleted = await blogService.deleteBlogById(id);
  if (!deleted) return res.status(404).json({ message: "Blog post not found" });
  return res.json({ success: true });
}
