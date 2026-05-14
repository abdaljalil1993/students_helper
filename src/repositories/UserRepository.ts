import { AppDataSource } from "../config/data-source";
import { User } from "../entities/User";
import { UserRole } from "../entities/enums";

export class UserRepository {
  private readonly repo = AppDataSource.getRepository(User);

  create(data: Partial<User>) {
    return this.repo.create(data);
  }

  save(user: User) {
    return this.repo.save(user);
  }

  findByEmail(email: string) {
    return this.repo.findOne({ where: { email } });
  }

  findById(id: number) {
    return this.repo.findOne({ where: { id } });
  }

  findAll() {
    return this.repo.find();
  }

  async updateRole(id: number, role: UserRole) {
    await this.repo.update({ id }, { role });
    return this.findById(id);
  }

  async deleteById(id: number) {
    const result = await this.repo.delete({ id });
    return result.affected === 1;
  }
}