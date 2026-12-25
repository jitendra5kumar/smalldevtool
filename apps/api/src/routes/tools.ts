import { Router } from "express";
import {
  genericToolHandler,
  generateTitleHandler,
  jsonFormatterHandler,
  passwordGeneratorHandler,
  trendingToolsHandler
} from "../controllers/toolController.js";
import { asyncHandler } from "../middlewares/asyncHandler.js";
import { validateToolInput } from "../middlewares/validateInput.js";

const toolsRouter = Router();

toolsRouter.post("/generate-title", validateToolInput, asyncHandler(generateTitleHandler));
toolsRouter.post("/password-generator", validateToolInput, asyncHandler(passwordGeneratorHandler));
toolsRouter.post("/json-formatter", validateToolInput, asyncHandler(jsonFormatterHandler));
toolsRouter.post("/:slug", validateToolInput, asyncHandler(genericToolHandler));
toolsRouter.get("/analytics/trending", asyncHandler(trendingToolsHandler));

export default toolsRouter;
