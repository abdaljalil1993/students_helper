import { Request, Response } from "express";
import { AnnouncementService } from "../services/AnnouncementService";

export class AnnouncementController {
  private readonly announcementService = new AnnouncementService();

  createAnnouncement = async (req: Request, res: Response) => {
    const announcement = await this.announcementService.createAnnouncement({
      ...req.body,
      createdById: req.user!.id,
    });
    res.status(201).json({ success: true, data: announcement });
  };

  getAnnouncements = async (_req: Request, res: Response) => {
    const announcements = await this.announcementService.getAnnouncements();
    res.json({ success: true, data: announcements });
  };
}