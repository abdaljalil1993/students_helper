import { Router } from "express";
import { ChatbotController } from "../controllers/ChatbotController";
import { asyncHandler } from "../utils/asyncHandler";
import { requireFields } from "../middlewares/validate.middleware";

const router = Router();
const controller = new ChatbotController();

router.post("/query", requireFields(["question"]), asyncHandler(controller.query));

export default router;