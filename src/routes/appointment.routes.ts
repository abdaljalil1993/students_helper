import { Router } from "express";
import { AppointmentController } from "../controllers/AppointmentController";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/role.middleware";
import { UserRole } from "../entities/enums";
import { asyncHandler } from "../utils/asyncHandler";
import { requireFields } from "../middlewares/validate.middleware";

const router = Router();
const controller = new AppointmentController();

router.post(
  "/",
  authenticate,
  authorize(UserRole.STUDENT),
  requireFields(["staffId", "appointmentDate", "reason"]),
  asyncHandler(controller.createAppointment)
);
router.get("/my", authenticate, asyncHandler(controller.getMyAppointments));
router.patch(
  "/:id/status",
  authenticate,
  authorize(UserRole.STAFF, UserRole.ADMIN),
  requireFields(["status"]),
  asyncHandler(controller.updateStatus)
);

export default router;