import { AppDataSource } from "../config/data-source";
import { Announcement } from "../entities/Announcement";

export class AnnouncementRepository {
  private readonly repo = AppDataSource.getRepository(Announcement);

  create(data: Partial<Announcement>) {
    return this.repo.create(data);
  }

  save(announcement: Announcement) {
    return this.repo.save(announcement);
  }

  findAll() {
    return this.repo.find({ relations: { createdBy: true }, order: { createdAt: "DESC" } });
  }
}