import { UserRole } from "../../entities/enums";

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: number;
        role: UserRole;
        email: string;
      };
    }
  }
}

export {};