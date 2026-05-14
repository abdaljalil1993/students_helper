import { Router } from "express";
import { FAQController } from "../controllers/FAQController";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/role.middleware";
import { UserRole } from "../entities/enums";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();
const controller = new FAQController();

router.get("/", asyncHandler(controller.getAllFAQs));
router.get("/search", asyncHandler(controller.searchFAQs));
router.post(
	"/questions",
	authenticate,
	authorize(UserRole.STUDENT),
	asyncHandler(controller.submitQuestion)
);
router.patch(
	"/:id/answer",
	authenticate,
	authorize(UserRole.ADMIN),
	asyncHandler(controller.answerQuestion)
);
router.post("/", authenticate, authorize(UserRole.ADMIN), asyncHandler(controller.createFAQ));
router.patch("/:id", authenticate, authorize(UserRole.ADMIN), asyncHandler(controller.updateFAQ));
router.delete("/:id", authenticate, authorize(UserRole.ADMIN), asyncHandler(controller.deleteFAQ));

export default router;