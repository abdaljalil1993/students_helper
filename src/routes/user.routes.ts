import { Router } from "express";
import { UserController } from "../controllers/UserController";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/role.middleware";
import { UserRole } from "../entities/enums";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();
const controller = new UserController();

router.get("/me", authenticate, asyncHandler(controller.getProfile));
router.patch("/me", authenticate, asyncHandler(controller.updateProfile));

router.get("/", authenticate, authorize(UserRole.ADMIN), asyncHandler(controller.getAllUsers));
router.patch(
  "/:id/role",
  authenticate,
  authorize(UserRole.ADMIN),
  asyncHandler(controller.assignRole)
);
router.delete(
  "/:id",
  authenticate,
  authorize(UserRole.ADMIN),
  asyncHandler(controller.deleteUser)
);

export default router;