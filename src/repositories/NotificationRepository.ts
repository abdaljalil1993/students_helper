import { AppDataSource } from "../config/data-source";
import { Notification } from "../entities/Notification";

export class NotificationRepository {
  private readonly repo = AppDataSource.getRepository(Notification);

  create(data: Partial<Notification>) {
    return this.repo.create(data);
  }

  save(notification: Notification) {
    return this.repo.save(notification);
  }

  findForUser(userId: number) {
    return this.repo.find({ where: { user: { id: userId } }, order: { createdAt: "DESC" } });
  }

  countUnread(userId: number) {
    return this.repo.count({ where: { user: { id: userId }, isRead: false } });
  }

  async markAsRead(id: number, userId: number) {
    const notification = await this.repo.findOne({ where: { id, user: { id: userId } } });
    if (!notification) {
      return null;
    }
    notification.isRead = true;
    return this.repo.save(notification);
  }
}