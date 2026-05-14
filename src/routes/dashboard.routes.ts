import { Router } from "express";
import { DashboardController } from "../controllers/DashboardController";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/role.middleware";
import { UserRole } from "../entities/enums";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();
const controller = new DashboardController();

router.get("/stats", authenticate, authorize(UserRole.ADMIN), asyncHandler(controller.getStats));

export default router;