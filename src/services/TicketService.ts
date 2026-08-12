import { TicketRepository } from "../repositories/TicketRepository";
import { UserRepository } from "../repositories/UserRepository";
import { ApiError } from "../utils/ApiError";
import { TicketCategory, TicketStatus, UserRole } from "../entities/enums";
import { NotificationService } from "./NotificationService";
import { toArabicLabel } from "../utils/displayLabels";

export class TicketService {
  private readonly ticketRepository = new TicketRepository();
  private readonly userRepository = new UserRepository();
  private readonly notificationService = new NotificationService();

  async createTicket(data: {
    title: string;
    description: string;
    category: TicketCategory;
    studentId: number;
  }) {
    const student = await this.userRepository.findById(data.studentId);
    if (!student) {
      throw new ApiError(404, "Student not found");
    }

    const ticket = this.ticketRepository.createTicket({
      title: data.title,
      description: data.description,
      category: data.category,
      createdBy: student,
      assignedTo: null,
    });

    const saved = await this.ticketRepository.saveTicket(ticket);
    await this.notificationService.createNotification(
      student.id,
      `تم إنشاء التذكرة رقم #${saved.id} بنجاح، وحالتها الحالية ${toArabicLabel(saved.status)}.`
    );

    return saved;
  }

  getMyTickets(studentId: number) {
    return this.ticketRepository.findByStudent(studentId);
  }

  getAllTickets() {
    return this.ticketRepository.findAll();
  }

  async getTicketById(ticketId: number) {
    const ticket = await this.ticketRepository.findById(ticketId);
    if (!ticket) {
      throw new ApiError(404, "Ticket not found");
    }
    return ticket;
  }

  async updateTicket(
    ticketId: number,
    actor: { id: number; role: UserRole },
    payload: { status?: TicketStatus; assignedToId?: number; responseMessage?: string }
  ) {
    const ticket = await this.ticketRepository.findById(ticketId);
    if (!ticket) {
      throw new ApiError(404, "Ticket not found");
    }

    if (payload.assignedToId !== undefined) {
      const staff = await this.userRepository.findById(payload.assignedToId);
      if (!staff || staff.role === UserRole.STUDENT) {
        throw new ApiError(400, "Assigned user must be staff or admin");
      }
      ticket.assignedTo = staff;
    }

    if (payload.status) {
      ticket.status = payload.status;
    }

    const updated = await this.ticketRepository.updateTicket(ticket);

    if (payload.responseMessage) {
      const author = await this.userRepository.findById(actor.id);
      if (!author) {
        throw new ApiError(404, "User not found");
      }
      const response = this.ticketRepository.createResponse({
        message: payload.responseMessage,
        author,
        ticket,
      });
      await this.ticketRepository.saveResponse(response);
    }

    await this.notificationService.createNotification(
      ticket.createdBy.id,
      `تم تحديث التذكرة رقم #${ticket.id} إلى الحالة ${toArabicLabel(updated.status)}.`
    );

    return this.ticketRepository.findById(updated.id);
  }
}