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
import { toArabicLabel } from "../utils/displayLabels";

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
    return res.render("landing/index", {
      title: "بوابة الدعم الجامعي",
      layout: "layouts/landing",
    });
  };

  renderResources = async (_req: Request, res: Response) => {
    return res.render("resources/index", {
      title: "الملفات والروابط المفيدة",
      resources: [
        {
          title: "نماذج الطلبات الجاهزة",
          description: "روابط مباشرة إلى نماذج الطلبات الأكثر استخدامًا داخل المنصة.",
          href: "/requests/new",
          label: "فتح نموذج طلب",
        },
        {
          title: "دليل سريع للطالب",
          description: "ملخص مختصر يوضح أهم خطوات استخدام المنصة والخدمات المتاحة.",
          href: "/faq",
          label: "قراءة الدليل",
        },
        {
          title: "تعليمات حجز المواعيد",
          description: "خطوات بسيطة لحجز موعد مع أحد أعضاء الإدارة أو الخدمات الطلابية.",
          href: "/appointments/new",
          label: "حجز موعد الآن",
        },
        {
          title: "روابط مهمة",
          description: "الوصول السريع إلى لوحة التحكم، التذاكر، والإعلانات من مكان واحد.",
          href: "/dashboard",
          label: "فتح لوحة التحكم",
        },
      ],
    });
  };

  renderLogin = async (req: Request, res: Response) => {
    const portal = String(req.query.portal ?? "").toLowerCase();
    const portalLabels: Record<string, string> = {
      student: "بوابة الطالب",
      staff: "بوابة الموظف",
      admin: "بوابة الإدارة",
    };

    return res.render("auth/login", {
      title: "تسجيل الدخول",
      layout: "layouts/auth",
      portalLabel: portalLabels[portal] ?? null,
    });
  };

  renderRegister = async (_req: Request, res: Response) => {
    return res.render("auth/register", { title: "إنشاء حساب", layout: "layouts/auth" });
  };

  login = async (req: Request, res: Response) => {
    const { email, password } = req.body;
    try {
      const result = await this.authService.login(email, password);
      res.cookie("token", result.token, { httpOnly: true, sameSite: "lax" });
      setFlashSuccess(res, `مرحبًا بعودتك، ${result.user.fullName}`);
      return res.redirect("/dashboard");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "فشل تسجيل الدخول");
      return res.redirect("/auth/login");
    }
  };

  register = async (req: Request, res: Response) => {
    const { fullName, email, password } = req.body;
    try {
      const result = await this.authService.register({ fullName, email, password, role: UserRole.STUDENT });
      res.cookie("token", result.token, { httpOnly: true, sameSite: "lax" });
      setFlashSuccess(res, "تم إنشاء الحساب بنجاح");
      return res.redirect("/dashboard");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "فشل إنشاء الحساب");
      return res.redirect("/auth/register");
    }
  };

  logout = async (_req: Request, res: Response) => {
    res.clearCookie("token");
    setFlashSuccess(res, "تم تسجيل الخروج بنجاح");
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
        title: "لوحة تحكم الإدارة",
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
      title: "لوحة التحكم",
      tickets: tickets.slice(0, 5),
      appointments: appointments.slice(0, 5),
      announcements: announcements.slice(0, 5),
      notifications: notifications.slice(0, 8),
      ticketStatuses: TicketStatus,
      appointmentStatuses: AppointmentStatus,
    });
  };

  renderStudentActivity = async (req: Request, res: Response) => {
    if (!req.user) {
      return res.redirect("/auth/login");
    }

    const [tickets, requests, appointments] = await Promise.all([
      this.ticketService.getMyTickets(req.user.id),
      this.requestService.getStudentRequests(req.user.id),
      this.appointmentService.getMyAppointments(req.user.id),
    ]);

    const activities = [
      ...tickets.map((ticket) => ({
        title: `تذكرة #${ticket.id} - ${ticket.title}`,
        description: `تم إنشاء تذكرة من فئة ${toArabicLabel(ticket.category)} وحالتها ${toArabicLabel(ticket.status)}.`,
        date: ticket.createdAt,
        href: `/tickets/${ticket.id}`,
      })),
      ...requests.map((request) => ({
        title: `طلب #${request.id}`,
        description: `تم إنشاء طلب من نوع ${toArabicLabel(request.type)} وحالته ${toArabicLabel(request.status)}.`,
        date: request.createdAt,
        href: `/requests`,
      })),
      ...appointments.map((appointment) => ({
        title: `موعد #${appointment.id}`,
        description: `تم حجز موعد مع ${appointment.staff.fullName} بتاريخ ${new Date(appointment.appointmentDate).toLocaleString("ar-EG")}.`,
        date: appointment.createdAt,
        href: `/appointments`,
      })),
    ]
      .sort((left, right) => new Date(right.date).getTime() - new Date(left.date).getTime())
      .slice(0, 5);

    return res.render("activity/index", {
      title: "سجل النشاط",
      activities,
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
      title: "التذاكر",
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
        title: "الوصول مرفوض",
      });
    }

    return res.render("tickets/details", {
      title: `التذكرة #${ticket.id}`,
      ticket,
      statuses: TicketStatus,
      isStaffView: req.user.role !== UserRole.STUDENT,
    });
  };

  renderNewTicket = async (_req: Request, res: Response) => {
    return res.render("tickets/new", {
      title: "إنشاء تذكرة",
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
      setFlashSuccess(res, "تم إنشاء التذكرة بنجاح");
      return res.redirect("/tickets");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "فشل إنشاء التذكرة");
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
      setFlashSuccess(res, "تم تحديث التذكرة بنجاح");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "فشل تحديث التذكرة");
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
      title: "الأسئلة الشائعة",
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
      setFlashSuccess(res, "تم إرسال سؤالك وسيتم الرد عليه قريبًا من الإدارة.");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "تعذر إرسال السؤال");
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
      setFlashSuccess(res, "تمت الإجابة على السؤال ونشره ضمن الأسئلة الشائعة");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "تعذر نشر الإجابة على السؤال");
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
      setFlashSuccess(res, "تمت إضافة السؤال الشائع بنجاح");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "تعذر إنشاء سؤال شائع");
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
      setFlashSuccess(res, "تم تحديث السؤال الشائع بنجاح");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "تعذر تحديث السؤال الشائع");
    }
    return res.redirect("/faq");
  };

  deleteFAQ = async (req: Request, res: Response) => {
    try {
      await this.faqService.deleteFAQ(Number(req.params.id));
      setFlashSuccess(res, "تم حذف السؤال الشائع بنجاح");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "تعذر حذف السؤال الشائع");
    }
    return res.redirect("/faq");
  };

  renderAppointments = async (req: Request, res: Response) => {
    if (!req.user) {
      return res.redirect("/auth/login");
    }

    const appointments = await this.appointmentService.getMyAppointments(req.user.id);
    return res.render("appointments/index", {
      title: "المواعيد",
      appointments,
      statuses: AppointmentStatus,
    });
  };

  renderAppointmentForm = async (_req: Request, res: Response) => {
    const users = await this.userService.getAllUsers();
    const staffUsers = users.filter((user) => user.role === UserRole.STAFF || user.role === UserRole.ADMIN);

    return res.render("appointments/new", {
      title: "حجز موعد",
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
      setFlashSuccess(res, "تم إرسال طلب الموعد بنجاح");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "فشل إرسال طلب الموعد");
    }

    return res.redirect("/appointments");
  };

  updateAppointmentStatus = async (req: Request, res: Response) => {
    try {
      await this.appointmentService.updateStatus(Number(req.params.id), req.body.status);
      setFlashSuccess(res, "تم تحديث حالة الموعد");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "تعذر تحديث حالة الموعد");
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
      title: "الطلبات الإدارية",
      requests,
      statuses: RequestStatus,
      isStaffView: req.user.role !== UserRole.STUDENT,
    });
  };

  renderRequestForm = async (_req: Request, res: Response) => {
    return res.render("requests/new", {
      title: "إنشاء طلب",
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
      setFlashSuccess(res, "تم إرسال الطلب بنجاح");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "فشل إرسال الطلب");
    }

    return res.redirect("/requests");
  };

  updateRequestStatus = async (req: Request, res: Response) => {
    try {
      await this.requestService.updateStatus(Number(req.params.id), req.body.status);
      setFlashSuccess(res, "تم تحديث حالة الطلب");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "تعذر تحديث حالة الطلب");
    }
    return res.redirect("/requests");
  };

  renderAnnouncements = async (_req: Request, res: Response) => {
    const announcements = await this.announcementService.getAnnouncements();
    return res.render("announcements/index", {
      title: "الإعلانات",
      announcements,
      priorities: AnnouncementPriority,
    });
  };

  renderAnnouncementForm = async (_req: Request, res: Response) => {
    return res.render("announcements/new", {
      title: "إنشاء إعلان",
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
      setFlashSuccess(res, "تم نشر الإعلان بنجاح");
      return res.redirect("/announcements");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "فشل إنشاء الإعلان");
      return res.redirect("/announcements/new");
    }
  };

  renderChatbot = async (_req: Request, res: Response) => {
    return res.render("chatbot/index", {
      title: "المساعد الذكي",
      messages: [],
    });
  };

  queryChatbot = async (req: Request, res: Response) => {
    const question = String(req.body.question ?? "");
    const result = await this.chatbotService.query(question);

    return res.render("chatbot/index", {
      title: "المساعد الذكي",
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
      title: "الإشعارات",
      notifications,
    });
  };

  markNotificationRead = async (req: Request, res: Response) => {
    if (!req.user) {
      return res.redirect("/auth/login");
    }

    try {
      await this.notificationService.markAsRead(Number(req.params.id), req.user.id);
      setFlashSuccess(res, "تم تحديد الإشعار كمقروء");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "تعذر تحديث حالة الإشعار");
    }

    return res.redirect("/notifications");
  };

  renderAdminUsers = async (_req: Request, res: Response) => {
    const users = await this.userService.getAllUsers();
    return res.render("admin/users", {
      title: "إدارة المستخدمين",
      users,
      roles: UserRole,
    });
  };

  updateUserRole = async (req: Request, res: Response) => {
    try {
      await this.userService.assignRole(Number(req.params.id), req.body.role);
      setFlashSuccess(res, "تم تحديث دور المستخدم");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "تعذر تحديث الدور");
    }
    return res.redirect("/admin/users");
  };

  deleteUser = async (req: Request, res: Response) => {
    try {
      await this.userService.deleteUser(Number(req.params.id));
      setFlashSuccess(res, "تم حذف المستخدم");
    } catch (error) {
      setFlashError(res, error instanceof Error ? error.message : "تعذر حذف المستخدم");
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
      title: "إدارة النظام",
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
