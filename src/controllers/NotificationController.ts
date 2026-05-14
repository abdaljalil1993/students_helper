import { Request, Response } from "express";
import { NotificationService } from "../services/NotificationService";

export class NotificationController {
  private readonly notificationService = new NotificationService();

  getMyNotifications = async (req: Request, res: Response) => {
    const notifications = await this.notificationService.getMyNotifications(req.user!.id);
    res.json({ success: true, data: notifications });
  };

  markAsRead = async (req: Request, res: Response) => {
    const notification = await this.notificationService.markAsRead(
      Number(req.params.id),
      req.user!.id
    );
    res.json({ success: true, data: notification });
  };
}