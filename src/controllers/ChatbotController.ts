import { Request, Response } from "express";
import { ChatbotService } from "../services/ChatbotService";

export class ChatbotController {
  private readonly chatbotService = new ChatbotService();

  query = async (req: Request, res: Response) => {
    const result = await this.chatbotService.query(String(req.body.question ?? ""));
    res.json({ success: true, data: result });
  };
}