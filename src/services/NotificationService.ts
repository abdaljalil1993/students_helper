import { NotificationRepository } from "../repositories/NotificationRepository";
import { UserRepository } from "../repositories/UserRepository";
import { ApiError } from "../utils/ApiError";

export class NotificationService {
  private readonly notificationRepository = new NotificationRepository();
  private readonly userRepository = new UserRepository();

  async createNotification(userId: number, message: string) {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new ApiError(404, "User not found");
    }

    const notification = this.notificationRepository.create({ user, message });
    return this.notificationRepository.save(notification);
  }

  getMyNotifications(userId: number) {
    return this.notificationRepository.findForUser(userId);
  }

  getUnreadCount(userId: number) {
    return this.notificationRepository.countUnread(userId);
  }

  async markAsRead(notificationId: number, userId: number) {
    const notification = await this.notificationRepository.markAsRead(notificationId, userId);
    if (!notification) {
      throw new ApiError(404, "Notification not found");
    }
    return notification;
  }
}