import { Router } from "express";
import { AnnouncementController } from "../controllers/AnnouncementController";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/role.middleware";
import { UserRole } from "../entities/enums";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();
const controller = new AnnouncementController();

router.get("/", asyncHandler(controller.getAnnouncements));
router.post("/", authenticate, authorize(UserRole.ADMIN), asyncHandler(controller.createAnnouncement));

export default router;