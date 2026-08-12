import { Router } from "express";
import { WebController } from "../controllers/WebController";
import { attachCurrentUser, requireWebAuth, requireWebRoles } from "../middlewares/webAuth.middleware";
import { UserRole } from "../entities/enums";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();
const controller = new WebController();

router.use(attachCurrentUser);

router.get("/", asyncHandler(controller.renderHome));
router.get(
  "/resources",
  requireWebAuth,
  requireWebRoles(UserRole.STUDENT),
  asyncHandler(controller.renderResources)
);

router.get("/auth/login", asyncHandler(controller.renderLogin));
router.post("/auth/login", asyncHandler(controller.login));
router.get("/auth/register", asyncHandler(controller.renderRegister));
router.post("/auth/register", asyncHandler(controller.register));
router.post("/auth/logout", asyncHandler(controller.logout));

router.get("/dashboard", requireWebAuth, asyncHandler(controller.renderDashboard));
router.get(
  "/activity",
  requireWebAuth,
  requireWebRoles(UserRole.STUDENT),
  asyncHandler(controller.renderStudentActivity)
);

router.get("/tickets", requireWebAuth, asyncHandler(controller.renderTickets));
router.get("/tickets/new", requireWebAuth, requireWebRoles(UserRole.STUDENT), asyncHandler(controller.renderNewTicket));
router.get("/tickets/:id", requireWebAuth, asyncHandler(controller.renderTicketDetails));
router.post("/tickets", requireWebAuth, requireWebRoles(UserRole.STUDENT), asyncHandler(controller.createTicket));
router.post(
  "/tickets/:id/update",
  requireWebAuth,
  requireWebRoles(UserRole.STAFF, UserRole.ADMIN),
  asyncHandler(controller.updateTicket)
);

router.get("/faq", asyncHandler(controller.renderFAQs));
router.post(
  "/faq/questions",
  requireWebAuth,
  requireWebRoles(UserRole.STUDENT),
  asyncHandler(controller.submitFAQQuestion)
);
router.post(
  "/faq/:id/answer",
  requireWebAuth,
  requireWebRoles(UserRole.ADMIN),
  asyncHandler(controller.answerFAQQuestion)
);
router.post("/faq", requireWebAuth, requireWebRoles(UserRole.ADMIN), asyncHandler(controller.createFAQ));
router.post(
  "/faq/:id/update",
  requireWebAuth,
  requireWebRoles(UserRole.ADMIN),
  asyncHandler(controller.updateFAQ)
);
router.post(
  "/faq/:id/delete",
  requireWebAuth,
  requireWebRoles(UserRole.ADMIN),
  asyncHandler(controller.deleteFAQ)
);

router.get("/appointments", requireWebAuth, asyncHandler(controller.renderAppointments));
router.get(
  "/appointments/new",
  requireWebAuth,
  requireWebRoles(UserRole.STUDENT),
  asyncHandler(controller.renderAppointmentForm)
);
router.post(
  "/appointments",
  requireWebAuth,
  requireWebRoles(UserRole.STUDENT),
  asyncHandler(controller.createAppointment)
);
router.post(
  "/appointments/:id/status",
  requireWebAuth,
  requireWebRoles(UserRole.STAFF, UserRole.ADMIN),
  asyncHandler(controller.updateAppointmentStatus)
);

router.get("/requests", requireWebAuth, asyncHandler(controller.renderRequests));
router.get("/requests/new", requireWebAuth, requireWebRoles(UserRole.STUDENT), asyncHandler(controller.renderRequestForm));
router.post("/requests", requireWebAuth, requireWebRoles(UserRole.STUDENT), asyncHandler(controller.createRequest));
router.post(
  "/requests/:id/status",
  requireWebAuth,
  requireWebRoles(UserRole.STAFF, UserRole.ADMIN),
  asyncHandler(controller.updateRequestStatus)
);

router.get("/announcements", asyncHandler(controller.renderAnnouncements));
router.get(
  "/announcements/new",
  requireWebAuth,
  requireWebRoles(UserRole.ADMIN),
  asyncHandler(controller.renderAnnouncementForm)
);
router.post(
  "/announcements",
  requireWebAuth,
  requireWebRoles(UserRole.ADMIN),
  asyncHandler(controller.createAnnouncement)
);

router.get("/chatbot", asyncHandler(controller.renderChatbot));
router.post("/chatbot", asyncHandler(controller.queryChatbot));

router.get("/notifications", requireWebAuth, asyncHandler(controller.renderNotifications));
router.post("/notifications/:id/read", requireWebAuth, asyncHandler(controller.markNotificationRead));

router.get("/admin/users", requireWebAuth, requireWebRoles(UserRole.ADMIN), asyncHandler(controller.renderAdminUsers));
router.post(
  "/admin/users/:id/role",
  requireWebAuth,
  requireWebRoles(UserRole.ADMIN),
  asyncHandler(controller.updateUserRole)
);
router.post(
  "/admin/users/:id/delete",
  requireWebAuth,
  requireWebRoles(UserRole.ADMIN),
  asyncHandler(controller.deleteUser)
);
router.get(
  "/admin/management",
  requireWebAuth,
  requireWebRoles(UserRole.ADMIN),
  asyncHandler(controller.renderAdminManagement)
);

export default router;