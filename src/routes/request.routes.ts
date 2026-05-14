import { Router } from "express";
import { RequestController } from "../controllers/RequestController";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/role.middleware";
import { UserRole } from "../entities/enums";
import { asyncHandler } from "../utils/asyncHandler";
import { requireFields } from "../middlewares/validate.middleware";

const router = Router();
const controller = new RequestController();

router.post(
  "/",
  authenticate,
  authorize(UserRole.STUDENT),
  requireFields(["type", "description"]),
  asyncHandler(controller.createRequest)
);
router.get("/my", authenticate, authorize(UserRole.STUDENT), asyncHandler(controller.getMyRequests));
router.get("/", authenticate, authorize(UserRole.STAFF, UserRole.ADMIN), asyncHandler(controller.getAllRequests));
router.patch(
  "/:id/status",
  authenticate,
  authorize(UserRole.STAFF, UserRole.ADMIN),
  requireFields(["status"]),
  asyncHandler(controller.updateStatus)
);

export default router;