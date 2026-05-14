import { Request, Response } from "express";
import { DashboardService } from "../services/DashboardService";

export class DashboardController {
  private readonly dashboardService = new DashboardService();

  getStats = async (_req: Request, res: Response) => {
    const stats = await this.dashboardService.getStats();
    res.json({ success: true, data: stats });
  };
}