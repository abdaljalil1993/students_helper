import { Router } from "express";
import { TicketController } from "../controllers/TicketController";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/role.middleware";
import { UserRole } from "../entities/enums";
import { asyncHandler } from "../utils/asyncHandler";
import { requireFields } from "../middlewares/validate.middleware";

const router = Router();
const controller = new TicketController();

router.post(
  "/",
  authenticate,
  authorize(UserRole.STUDENT),
  requireFields(["title", "description", "category"]),
  asyncHandler(controller.createTicket)
);
router.get("/my", authenticate, authorize(UserRole.STUDENT), asyncHandler(controller.getMyTickets));
router.get(
  "/",
  authenticate,
  authorize(UserRole.STAFF, UserRole.ADMIN),
  asyncHandler(controller.getAllTickets)
);
router.patch(
  "/:id",
  authenticate,
  authorize(UserRole.STAFF, UserRole.ADMIN),
  asyncHandler(controller.updateTicket)
);

export default router;