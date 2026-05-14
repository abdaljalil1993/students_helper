import { Request, Response } from "express";
import { TicketService } from "../services/TicketService";

export class TicketController {
  private readonly ticketService = new TicketService();

  createTicket = async (req: Request, res: Response) => {
    const ticket = await this.ticketService.createTicket({
      ...req.body,
      studentId: req.user!.id,
    });
    res.status(201).json({ success: true, data: ticket });
  };

  getMyTickets = async (req: Request, res: Response) => {
    const tickets = await this.ticketService.getMyTickets(req.user!.id);
    res.json({ success: true, data: tickets });
  };

  getAllTickets = async (_req: Request, res: Response) => {
    const tickets = await this.ticketService.getAllTickets();
    res.json({ success: true, data: tickets });
  };

  updateTicket = async (req: Request, res: Response) => {
    const ticket = await this.ticketService.updateTicket(
      Number(req.params.id),
      { id: req.user!.id, role: req.user!.role },
      req.body
    );
    res.json({ success: true, data: ticket });
  };
}