import { Router } from "express";
import authRoutes from "./auth.routes";
import userRoutes from "./user.routes";
import ticketRoutes from "./ticket.routes";
import faqRoutes from "./faq.routes";
import appointmentRoutes from "./appointment.routes";
import requestRoutes from "./request.routes";
import announcementRoutes from "./announcement.routes";
import notificationRoutes from "./notification.routes";
import chatbotRoutes from "./chatbot.routes";
import dashboardRoutes from "./dashboard.routes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/tickets", ticketRoutes);
router.use("/faq", faqRoutes);
router.use("/appointments", appointmentRoutes);
router.use("/requests", requestRoutes);
router.use("/announcements", announcementRoutes);
router.use("/notifications", notificationRoutes);
router.use("/chatbot", chatbotRoutes);
router.use("/dashboard", dashboardRoutes);

export default router;