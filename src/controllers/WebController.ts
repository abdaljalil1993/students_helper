import { Request, Response } from "express";
import { AuthService } from "../services/AuthService";
import { TicketService } from "../services/TicketService";
import { FAQService } from "../services/FAQService";
import { AppointmentService } from "../services/AppointmentService";
import { RequestService } from "../services/RequestService";
import { AnnouncementService } from "../services/AnnouncementService";
import { NotificationService } from "../services/NotificationService";
import { DashboardService } from "../services/DashboardService";
import { ChatbotService } from "../services/ChatbotService";
import {
  AnnouncementAudience,
  AnnouncementPriority,
  AppointmentStatus,
  RequestStatus,
  RequestType,
  TicketCategory,
  TicketStatus,
  UserRole,
} from "../entities/enums";
import { setFlashError, setFlashSuccess } from "../middlewares/flash.middleware";
import { paginate } from "../utils/paginate";
import { UserService } from "../services/UserService";

export class WebController {
  private readonly authService = new AuthService();
  private readonly userService = new UserService();
  private readonly ticketService = new TicketService();
  private readonly faqService = new FAQService();
  private readonly appointmentService = new AppointmentService();
  private readonly requestService = new RequestService();
  private readonly announcementService = new AnnouncementService();
  private readonly notificationService = new NotificationService();
  private readonly dashboardService = new DashboardService();
  private readonly chatbotService = new ChatbotService();

  renderHome = async (_req: Request, res: Response) => {
    return res.redirect("/dashboard");
  };

  renderLogin = async (_req: Request, res: Response) => {
    return res.render("auth/login", { title: "Login", layout: "layouts/auth" });
  };

  renderRegister = async (_req: Request, res: Response) => {
    return res.render("auth/register", { title: "Register", layout: "layouts/auth" });
  };

  login = async (req: Request, res: Response) => {
    const { email, password } = req.body;
    try {
      const result = await this.authService.login(email, password);
      res.cookie("token", result.token, { httpOnly: true, sameSite: "lax" });
      setFlashSuccess(res, `Welcome back, ${result.user.fullName}`);
      return res.redirect("/dashboard");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "Login failed");
      return res.redirect("/auth/login");
    }
  };

  register = async (req: Request, res: Response) => {
    const { fullName, email, password } = req.body;
    try {
      const result = await this.authService.register({ fullName, email, password, role: UserRole.STUDENT });
      res.cookie("token", result.token, { httpOnly: true, sameSite: "lax" });
      setFlashSuccess(res, "Registration completed successfully");
      return res.redirect("/dashboard");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "Registration failed");
      return res.redirect("/auth/register");
    }
  };

  logout = async (_req: Request, res: Response) => {
    res.clearCookie("token");
    setFlashSuccess(res, "You have been logged out");
    return res.redirect("/auth/login");
  };

  renderDashboard = async (req: Request, res: Response) => {
    if (!req.user) {
      return res.redirect("/auth/login");
    }

    const announcements = await this.announcementService.getAnnouncements();
    const notifications = await this.notificationService.getMyNotifications(req.user.id);

    if (req.user.role === UserRole.ADMIN) {
      const stats = await this.dashboardService.getStats();
      return res.render("dashboard/admin", {
        title: "Admin Dashboard",
        stats,
        announcements: announcements.slice(0, 5),
        notifications: notifications.slice(0, 8),
      });
    }

    const tickets =
      req.user.role === UserRole.STUDENT
        ? await this.ticketService.getMyTickets(req.user.id)
        : await this.ticketService.getAllTickets();
    const appointments = await this.appointmentService.getMyAppointments(req.user.id);

    return res.render("dashboard/student", {
      title: "Dashboard",
      tickets: tickets.slice(0, 5),
      appointments: appointments.slice(0, 5),
      announcements: announcements.slice(0, 5),
      notifications: notifications.slice(0, 8),
      ticketStatuses: TicketStatus,
      appointmentStatuses: AppointmentStatus,
    });
  };

  renderTickets = async (req: Request, res: Response) => {
    if (!req.user) {
      return res.redirect("/auth/login");
    }

    const page = Number(req.query.page ?? 1);
    const pageSize = Number(req.query.pageSize ?? 10);
    const tickets =
      req.user.role === UserRole.STUDENT
        ? await this.ticketService.getMyTickets(req.user.id)
        : await this.ticketService.getAllTickets();

    const paged = paginate(tickets, page, pageSize);

    return res.render("tickets/index", {
      title: "Tickets",
      tickets: paged.items,
      pagination: paged.pagination,
      categories: TicketCategory,
      statuses: TicketStatus,
      isStaffView: req.user.role !== UserRole.STUDENT,
    });
  };

  renderTicketDetails = async (req: Request, res: Response) => {
    if (!req.user) {
      return res.redirect("/auth/login");
    }

    const ticket = await this.ticketService.getTicketById(Number(req.params.id));
    if (req.user.role === UserRole.STUDENT && ticket.createdBy.id !== req.user.id) {
      return res.status(403).render("dashboard/forbidden", {
        title: "Forbidden",
      });
    }

    return res.render("tickets/details", {
      title: `Ticket #${ticket.id}`,
      ticket,
      statuses: TicketStatus,
      isStaffView: req.user.role !== UserRole.STUDENT,
    });
  };

  renderNewTicket = async (_req: Request, res: Response) => {
    return res.render("tickets/new", {
      title: "Create Ticket",
      categories: TicketCategory,
    });
  };

  createTicket = async (req: Request, res: Response) => {
    if (!req.user) {
      return res.redirect("/auth/login");
    }

    try {
      await this.ticketService.createTicket({
        title: req.body.title,
        description: req.body.description,
        category: req.body.category,
        studentId: req.user.id,
      });
      setFlashSuccess(res, "Ticket created successfully");
      return res.redirect("/tickets");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "Ticket creation failed");
      return res.redirect("/tickets/new");
    }
  };

  updateTicket = async (req: Request, res: Response) => {
    if (!req.user) {
      return res.redirect("/auth/login");
    }

    try {
      await this.ticketService.updateTicket(
        Number(req.params.id),
        { id: req.user.id, role: req.user.role },
        {
          status: req.body.status,
          assignedToId: req.body.assignedToId ? Number(req.body.assignedToId) : undefined,
          responseMessage: req.body.responseMessage,
        }
      );
      setFlashSuccess(res, "Ticket updated successfully");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "Ticket update failed");
    }

    return res.redirect("/tickets");
  };

  renderFAQs = async (req: Request, res: Response) => {
    const q = String(req.query.q ?? "").trim();
    const category = String(req.query.category ?? "").trim();

    const faqs = q ? await this.faqService.searchFAQs(q) : await this.faqService.getPublicFAQs();
    const filtered = category ? faqs.filter((faq) => faq.category === category) : faqs;
    const categories = [...new Set((await this.faqService.getPublicFAQs()).map((faq) => faq.category))];
    const pendingFAQs = req.user?.role === UserRole.ADMIN ? await this.faqService.getPendingFAQs() : [];

    return res.render("faq/index", {
      title: "FAQs",
      faqs: filtered,
      pendingFAQs,
      search: q,
      category,
      categories,
    });
  };

  submitFAQQuestion = async (req: Request, res: Response) => {
    if (!req.user) {
      return res.redirect("/auth/login");
    }

    try {
      const profile = await this.userService.getProfile(req.user.id);
      await this.faqService.submitQuestion({
        question: req.body.question,
        category: req.body.category,
        askedByName: profile.fullName,
      });
      setFlashSuccess(res, "Your question was submitted. Admin will answer it soon.");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "Failed to submit question");
    }
    return res.redirect("/faq");
  };

  answerFAQQuestion = async (req: Request, res: Response) => {
    if (!req.user) {
      return res.redirect("/auth/login");
    }

    try {
      const profile = await this.userService.getProfile(req.user.id);
      await this.faqService.answerQuestion(Number(req.params.id), {
        answer: req.body.answer,
        category: req.body.category,
        answeredByName: profile.fullName,
      });
      setFlashSuccess(res, "Question answered and published in FAQ");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "Failed to answer question");
    }
    return res.redirect("/faq");
  };

  createFAQ = async (req: Request, res: Response) => {
    try {
      await this.faqService.createFAQ({
        question: req.body.question,
        answer: req.body.answer,
        category: req.body.category,
      });
      setFlashSuccess(res, "FAQ created successfully");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "Failed to create FAQ");
    }
    return res.redirect("/faq");
  };

  updateFAQ = async (req: Request, res: Response) => {
    try {
      await this.faqService.updateFAQ(Number(req.params.id), {
        question: req.body.question,
        answer: req.body.answer,
        category: req.body.category,
      });
      setFlashSuccess(res, "FAQ updated successfully");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "Failed to update FAQ");
    }
    return res.redirect("/faq");
  };

  deleteFAQ = async (req: Request, res: Response) => {
    try {
      await this.faqService.deleteFAQ(Number(req.params.id));
      setFlashSuccess(res, "FAQ deleted successfully");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "Failed to delete FAQ");
    }
    return res.redirect("/faq");
  };

  renderAppointments = async (req: Request, res: Response) => {
    if (!req.user) {
      return res.redirect("/auth/login");
    }

    const appointments = await this.appointmentService.getMyAppointments(req.user.id);
    return res.render("appointments/index", {
      title: "Appointments",
      appointments,
      statuses: AppointmentStatus,
    });
  };

  renderAppointmentForm = async (_req: Request, res: Response) => {
    const users = await this.userService.getAllUsers();
    const staffUsers = users.filter((user) => user.role === UserRole.STAFF || user.role === UserRole.ADMIN);

    return res.render("appointments/new", {
      title: "Book Appointment",
      staffUsers,
    });
  };

  createAppointment = async (req: Request, res: Response) => {
    if (!req.user) {
      return res.redirect("/auth/login");
    }

    try {
      await this.appointmentService.createAppointment({
        studentId: req.user.id,
        staffId: Number(req.body.staffId),
        appointmentDate: req.body.appointmentDate,
        reason: req.body.reason,
      });
      setFlashSuccess(res, "Appointment request submitted");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "Appointment request failed");
    }

    return res.redirect("/appointments");
  };

  updateAppointmentStatus = async (req: Request, res: Response) => {
    try {
      await this.appointmentService.updateStatus(Number(req.params.id), req.body.status);
      setFlashSuccess(res, "Appointment status updated");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "Failed to update appointment status");
    }
    return res.redirect("/appointments");
  };

  renderRequests = async (req: Request, res: Response) => {
    if (!req.user) {
      return res.redirect("/auth/login");
    }

    const requests =
      req.user.role === UserRole.STUDENT
        ? await this.requestService.getStudentRequests(req.user.id)
        : await this.requestService.getAllRequests();

    return res.render("requests/index", {
      title: "Administrative Requests",
      requests,
      statuses: RequestStatus,
      isStaffView: req.user.role !== UserRole.STUDENT,
    });
  };

  renderRequestForm = async (_req: Request, res: Response) => {
    return res.render("requests/new", {
      title: "Create Request",
      requestTypes: RequestType,
    });
  };

  createRequest = async (req: Request, res: Response) => {
    if (!req.user) {
      return res.redirect("/auth/login");
    }

    try {
      await this.requestService.createRequest({
        studentId: req.user.id,
        type: req.body.type,
        description: req.body.description,
        attachment: req.body.attachment,
      });
      setFlashSuccess(res, "Request submitted successfully");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "Request submission failed");
    }

    return res.redirect("/requests");
  };

  updateRequestStatus = async (req: Request, res: Response) => {
    try {
      await this.requestService.updateStatus(Number(req.params.id), req.body.status);
      setFlashSuccess(res, "Request status updated");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "Failed to update request status");
    }
    return res.redirect("/requests");
  };

  renderAnnouncements = async (_req: Request, res: Response) => {
    const announcements = await this.announcementService.getAnnouncements();
    return res.render("announcements/index", {
      title: "Announcements",
      announcements,
      priorities: AnnouncementPriority,
    });
  };

  renderAnnouncementForm = async (_req: Request, res: Response) => {
    return res.render("announcements/new", {
      title: "Create Announcement",
      audiences: AnnouncementAudience,
      priorities: AnnouncementPriority,
    });
  };

  createAnnouncement = async (req: Request, res: Response) => {
    if (!req.user) {
      return res.redirect("/auth/login");
    }

    try {
      await this.announcementService.createAnnouncement({
        title: req.body.title,
        content: req.body.content,
        targetAudience: req.body.targetAudience,
        priority: req.body.priority,
        createdById: req.user.id,
      });
      setFlashSuccess(res, "Announcement published");
      return res.redirect("/announcements");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "Announcement creation failed");
      return res.redirect("/announcements/new");
    }
  };

  renderChatbot = async (_req: Request, res: Response) => {
    return res.render("chatbot/index", {
      title: "Support Chatbot",
      messages: [],
    });
  };

  queryChatbot = async (req: Request, res: Response) => {
    const question = String(req.body.question ?? "");
    const result = await this.chatbotService.query(question);

    return res.render("chatbot/index", {
      title: "Support Chatbot",
      messages: [
        { role: "user", text: question },
        { role: "bot", text: result.answer },
      ],
    });
  };

  renderNotifications = async (req: Request, res: Response) => {
    if (!req.user) {
      return res.redirect("/auth/login");
    }

    const notifications = await this.notificationService.getMyNotifications(req.user.id);
    return res.render("dashboard/notifications", {
      title: "Notifications",
      notifications,
    });
  };

  markNotificationRead = async (req: Request, res: Response) => {
    if (!req.user) {
      return res.redirect("/auth/login");
    }

    try {
      await this.notificationService.markAsRead(Number(req.params.id), req.user.id);
      setFlashSuccess(res, "Notification marked as read");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "Unable to update notification");
    }

    return res.redirect("/notifications");
  };

  renderAdminUsers = async (_req: Request, res: Response) => {
    const users = await this.userService.getAllUsers();
    return res.render("admin/users", {
      title: "Manage Users",
      users,
      roles: UserRole,
    });
  };

  updateUserRole = async (req: Request, res: Response) => {
    try {
      await this.userService.assignRole(Number(req.params.id), req.body.role);
      setFlashSuccess(res, "User role updated");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "Failed to update role");
    }
    return res.redirect("/admin/users");
  };

  deleteUser = async (req: Request, res: Response) => {
    try {
      await this.userService.deleteUser(Number(req.params.id));
      setFlashSuccess(res, "User deleted");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "Failed to delete user");
    }
    return res.redirect("/admin/users");
  };

  renderAdminManagement = async (_req: Request, res: Response) => {
    const [tickets, faqs, requests, announcements] = await Promise.all([
      this.ticketService.getAllTickets(),
      this.faqService.getAllFAQs(),
      this.requestService.getAllRequests(),
      this.announcementService.getAnnouncements(),
    ]);

    return res.render("admin/management", {
      title: "Admin Management",
      tickets,
      faqs,
      requests,
      announcements,
      ticketStatuses: TicketStatus,
      requestStatuses: RequestStatus,
      audiences: AnnouncementAudience,
      priorities: AnnouncementPriority,
    });
  };
}
