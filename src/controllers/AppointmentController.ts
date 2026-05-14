import { Request, Response } from "express";
import { AppointmentService } from "../services/AppointmentService";

export class AppointmentController {
  private readonly appointmentService = new AppointmentService();

  createAppointment = async (req: Request, res: Response) => {
    const appointment = await this.appointmentService.createAppointment({
      ...req.body,
      studentId: req.user!.id,
    });
    res.status(201).json({ success: true, data: appointment });
  };

  getMyAppointments = async (req: Request, res: Response) => {
    const appointments = await this.appointmentService.getMyAppointments(req.user!.id);
    res.json({ success: true, data: appointments });
  };

  updateStatus = async (req: Request, res: Response) => {
    const updated = await this.appointmentService.updateStatus(Number(req.params.id), req.body.status);
    res.json({ success: true, data: updated });
  };
}