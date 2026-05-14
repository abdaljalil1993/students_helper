import { Router } from "express";
import { AuthController } from "../controllers/AuthController";
import { asyncHandler } from "../utils/asyncHandler";
import { requireFields } from "../middlewares/validate.middleware";

const router = Router();
const controller = new AuthController();

router.post(
  "/register",
  requireFields(["fullName", "email", "password"]),
  asyncHandler(controller.register)
);
router.post("/login", requireFields(["email", "password"]), asyncHandler(controller.login));

export default router;