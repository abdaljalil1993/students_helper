import { AppDataSource } from "../config/data-source";
import { Ticket } from "../entities/Ticket";
import { TicketResponse } from "../entities/TicketResponse";

export class TicketRepository {
  private readonly ticketRepo = AppDataSource.getRepository(Ticket);
  private readonly responseRepo = AppDataSource.getRepository(TicketResponse);

  createTicket(data: Partial<Ticket>) {
    return this.ticketRepo.create(data);
  }

  saveTicket(ticket: Ticket) {
    return this.ticketRepo.save(ticket);
  }

  findById(id: number) {
    return this.ticketRepo.findOne({
      where: { id },
      relations: { createdBy: true, assignedTo: true, responses: { author: true } },
    });
  }

  findByStudent(studentId: number) {
    return this.ticketRepo.find({
      where: { createdBy: { id: studentId } },
      relations: { assignedTo: true, responses: { author: true } },
      order: { createdAt: "DESC" },
    });
  }

  findAll() {
    return this.ticketRepo.find({
      relations: { createdBy: true, assignedTo: true },
      order: { createdAt: "DESC" },
    });
  }

  async updateTicket(ticket: Ticket) {
    return this.ticketRepo.save(ticket);
  }

  createResponse(data: Partial<TicketResponse>) {
    return this.responseRepo.create(data);
  }

  saveResponse(response: TicketResponse) {
    return this.responseRepo.save(response);
  }

  getCategoryStats() {
    return this.ticketRepo
      .createQueryBuilder("ticket")
      .select("ticket.category", "category")
      .addSelect("COUNT(*)", "count")
      .groupBy("ticket.category")
      .orderBy("count", "DESC")
      .getRawMany();
  }

  getStatusStats() {
    return this.ticketRepo
      .createQueryBuilder("ticket")
      .select("ticket.status", "status")
      .addSelect("COUNT(*)", "count")
      .groupBy("ticket.status")
      .getRawMany();
  }
}