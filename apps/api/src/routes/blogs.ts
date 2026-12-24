import { Router } from "express";
import {
  listBlogsHandler,
  getBlogHandler,
  createBlogHandler,
  updateBlogHandler,
  deleteBlogHandler
} from "../controllers/blogController.js";

import { requireAdmin } from "../middlewares/adminAuth.js";

const blogsRouter = Router();

blogsRouter.get("/", listBlogsHandler);
blogsRouter.get("/:slug", getBlogHandler);
blogsRouter.post("/", requireAdmin, createBlogHandler);
blogsRouter.put("/:id", requireAdmin, updateBlogHandler);
blogsRouter.delete("/:id", requireAdmin, deleteBlogHandler);

export default blogsRouter;
