import { UserRepository } from "../repositories/UserRepository";
import { ApiError } from "../utils/ApiError";
import { comparePassword, hashPassword } from "../utils/password";
import { signJwt } from "../utils/jwt";
import { UserRole } from "../entities/enums";

export class AuthService {
  private readonly userRepository = new UserRepository();

  async register(data: {
    fullName: string;
    email: string;
    password: string;
    role?: UserRole;
    department?: string;
  }) {
    const existing = await this.userRepository.findByEmail(data.email);
    if (existing) {
      throw new ApiError(409, "Email already registered");
    }

    const user = this.userRepository.create({
      fullName: data.fullName,
      email: data.email,
      password: await hashPassword(data.password),
      role: data.role ?? UserRole.STUDENT,
      department: data.department ?? null,
    });

    const saved = await this.userRepository.save(user);
    const token = signJwt({ id: saved.id, role: saved.role, email: saved.email });

    return {
      token,
      user: {
        id: saved.id,
        fullName: saved.fullName,
        email: saved.email,
        role: saved.role,
      },
    };
  }

  async login(email: string, password: string) {
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw new ApiError(401, "Invalid credentials");
    }

    const matches = await comparePassword(password, user.password);
    if (!matches) {
      throw new ApiError(401, "Invalid credentials");
    }

    const token = signJwt({ id: user.id, role: user.role, email: user.email });

    return {
      token,
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    };
  }
}