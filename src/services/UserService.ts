import { UserRepository } from "../repositories/UserRepository";
import { ApiError } from "../utils/ApiError";
import { UserRole } from "../entities/enums";

export class UserService {
  private readonly userRepository = new UserRepository();

  getAllUsers() {
    return this.userRepository.findAll();
  }

  async getProfile(userId: number) {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new ApiError(404, "User not found");
    }
    return user;
  }

  async updateProfile(userId: number, data: { fullName?: string; department?: string }) {
    const user = await this.getProfile(userId);
    user.fullName = data.fullName ?? user.fullName;
    user.department = data.department ?? user.department;
    return this.userRepository.save(user);
  }

  async assignRole(userId: number, role: UserRole) {
    const updated = await this.userRepository.updateRole(userId, role);
    if (!updated) {
      throw new ApiError(404, "User not found");
    }
    return updated;
  }

  async deleteUser(userId: number) {
    const deleted = await this.userRepository.deleteById(userId);
    if (!deleted) {
      throw new ApiError(404, "User not found");
    }
    return { success: true };
  }
}