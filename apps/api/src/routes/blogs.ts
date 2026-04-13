import { Router } from "express";
import {
  listBlogsHandler,
  getBlogHandler,
  createBlogHandler,
  updateBlogHandler,
  deleteBlogHandler
} from "../controllers/blogController.js";

const blogsRouter = Router();

blogsRouter.get("/", listBlogsHandler);
blogsRouter.get("/:slug", getBlogHandler);
blogsRouter.post("/", createBlogHandler);
blogsRouter.put("/:id", updateBlogHandler);
blogsRouter.delete("/:id", deleteBlogHandler);

export default blogsRouter;
