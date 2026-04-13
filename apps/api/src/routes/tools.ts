import { Router } from "express";
import {
  genericToolHandler,
  generateTitleHandler,
  jsonFormatterHandler,
  passwordGeneratorHandler,
  trendingToolsHandler
} from "../controllers/toolController.js";
import { validateToolInput } from "../middlewares/validateInput.js";

const toolsRouter = Router();

toolsRouter.post("/generate-title", validateToolInput, generateTitleHandler);
toolsRouter.post("/password-generator", validateToolInput, passwordGeneratorHandler);
toolsRouter.post("/json-formatter", validateToolInput, jsonFormatterHandler);
toolsRouter.post("/:slug", validateToolInput, genericToolHandler);
toolsRouter.get("/analytics/trending", trendingToolsHandler);

export default toolsRouter;
