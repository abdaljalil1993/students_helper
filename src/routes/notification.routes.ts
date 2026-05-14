import { Router } from "express";
import { NotificationController } from "../controllers/NotificationController";
import { authenticate } from "../middlewares/auth.middleware";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();
const controller = new NotificationController();

router.get("/my", authenticate, asyncHandler(controller.getMyNotifications));
router.patch("/:id/read", authenticate, asyncHandler(controller.markAsRead));

export default router;