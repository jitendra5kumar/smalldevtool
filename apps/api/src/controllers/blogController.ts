import { Request, Response } from "express";
import * as blogService from "../services/blogService.js";
import { HttpError } from "../utils/httpError.js";

/** Lets the CDN answer repeated reads. Only published posts are ever returned. */
const PUBLIC_CACHE = "public, max-age=0, s-maxage=300, stale-while-revalidate=3600";

export async function listBlogsHandler(req: Request, res: Response) {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 20;
  const tag = typeof req.query.tag === "string" ? req.query.tag : undefined;

  const result = await blogService.listPublishedBlogs({ page, limit, tag });
  res.set("Cache-Control", PUBLIC_CACHE);
  return res.json(result);
}

export async function getBlogHandler(req: Request, res: Response) {
  const blog = await blogService.getPublishedBlog(req.params.slug);
  if (!blog) throw new HttpError(404, "Blog post not found");
  res.set("Cache-Control", PUBLIC_CACHE);
  return res.json(blog);
}
