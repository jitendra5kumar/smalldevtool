import { Router } from "express";
import {
  listBlogsHandler,
  getBlogHandler,
  createBlogHandler,
  updateBlogHandler,
  deleteBlogHandler
} from "../controllers/blogController.js";

import { asyncHandler } from "../middlewares/asyncHandler.js";
import { requireAdmin } from "../middlewares/adminAuth.js";

const blogsRouter = Router();

blogsRouter.get("/", asyncHandler(listBlogsHandler));
blogsRouter.get("/:slug", asyncHandler(getBlogHandler));
blogsRouter.post("/", requireAdmin, asyncHandler(createBlogHandler));
blogsRouter.put("/:id", requireAdmin, asyncHandler(updateBlogHandler));
blogsRouter.delete("/:id", requireAdmin, asyncHandler(deleteBlogHandler));

export default blogsRouter;
