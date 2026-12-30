import { Router } from "express";
import { getBlogHandler, listBlogsHandler } from "../controllers/blogController.js";
import { asyncHandler } from "../middlewares/asyncHandler.js";

/** Read only. Posts are written by the content command in apps/api/content. */
const blogsRouter = Router();

blogsRouter.get("/", asyncHandler(listBlogsHandler));
blogsRouter.get("/:slug", asyncHandler(getBlogHandler));

export default blogsRouter;
