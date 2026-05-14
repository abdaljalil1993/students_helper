import { AppDataSource } from "../config/data-source";
import { User } from "../entities/User";

export class DashboardRepository {
  private readonly userRepo = AppDataSource.getRepository(User);

  countUsers() {
    return this.userRepo.count();
  }
}