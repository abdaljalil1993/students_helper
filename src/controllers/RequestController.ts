import { Request, Response } from "express";
import { RequestService } from "../services/RequestService";

export class RequestController {
  private readonly requestService = new RequestService();

  createRequest = async (req: Request, res: Response) => {
    const supportRequest = await this.requestService.createRequest({
      ...req.body,
      studentId: req.user!.id,
    });
    res.status(201).json({ success: true, data: supportRequest });
  };

  getMyRequests = async (req: Request, res: Response) => {
    const requests = await this.requestService.getStudentRequests(req.user!.id);
    res.json({ success: true, data: requests });
  };

  getAllRequests = async (_req: Request, res: Response) => {
    const requests = await this.requestService.getAllRequests();
    res.json({ success: true, data: requests });
  };

  updateStatus = async (req: Request, res: Response) => {
    const updated = await this.requestService.updateStatus(Number(req.params.id), req.body.status);
    res.json({ success: true, data: updated });
  };
}