import { Request, Response } from "express";
import { UserService } from "../services/UserService";

export class UserController {
  private readonly userService = new UserService();

  getAllUsers = async (_req: Request, res: Response) => {
    const users = await this.userService.getAllUsers();
    res.json({ success: true, data: users });
  };

  getProfile = async (req: Request, res: Response) => {
    const user = await this.userService.getProfile(req.user!.id);
    res.json({ success: true, data: user });
  };

  updateProfile = async (req: Request, res: Response) => {
    const updated = await this.userService.updateProfile(req.user!.id, req.body);
    res.json({ success: true, data: updated });
  };

  assignRole = async (req: Request, res: Response) => {
    const updated = await this.userService.assignRole(Number(req.params.id), req.body.role);
    res.json({ success: true, data: updated });
  };

  deleteUser = async (req: Request, res: Response) => {
    const result = await this.userService.deleteUser(Number(req.params.id));
    res.json({ success: true, data: result });
  };
}