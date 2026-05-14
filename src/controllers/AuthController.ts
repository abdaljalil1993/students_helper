import { Request, Response } from "express";
import { AuthService } from "../services/AuthService";

export class AuthController {
  private readonly authService = new AuthService();

  register = async (req: Request, res: Response) => {
    const result = await this.authService.register(req.body);
    res.status(201).json({ success: true, data: result });
  };

  login = async (req: Request, res: Response) => {
    const { email, password } = req.body;
    const result = await this.authService.login(email, password);
    res.status(200).json({ success: true, data: result });
  };
}