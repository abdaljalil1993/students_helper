import { AnnouncementRepository } from "../repositories/AnnouncementRepository";
import { UserRepository } from "../repositories/UserRepository";
import { ApiError } from "../utils/ApiError";
import { AnnouncementAudience, AnnouncementPriority, UserRole } from "../entities/enums";
import { NotificationService } from "./NotificationService";

export class AnnouncementService {
  private readonly announcementRepository = new AnnouncementRepository();
  private readonly userRepository = new UserRepository();
  private readonly notificationService = new NotificationService();

  async createAnnouncement(data: {
    title: string;
    content: string;
    targetAudience: AnnouncementAudience;
    priority: AnnouncementPriority;
    createdById: number;
  }) {
    const createdBy = await this.userRepository.findById(data.createdById);
    if (!createdBy) {
      throw new ApiError(404, "Admin not found");
    }

    const announcement = this.announcementRepository.create({
      title: data.title,
      content: data.content,
      targetAudience: data.targetAudience,
      priority: data.priority,
      createdBy,
    });

    const saved = await this.announcementRepository.save(announcement);

    const users = await this.userRepository.findAll();
    const recipients = users.filter((user) => {
      if (saved.targetAudience === AnnouncementAudience.ALL) {
        return true;
      }
      if (saved.targetAudience === AnnouncementAudience.STAFF) {
        return user.role === UserRole.STAFF || user.role === UserRole.ADMIN;
      }
      return user.role === UserRole.STUDENT;
    });

    await Promise.all(
      recipients.map((user) =>
        this.notificationService.createNotification(user.id, `Announcement: ${saved.title}`)
      )
    );

    return saved;
  }

  getAnnouncements() {
    return this.announcementRepository.findAll();
  }
}