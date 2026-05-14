import { SupportRequestRepository } from "../repositories/SupportRequestRepository";
import { UserRepository } from "../repositories/UserRepository";
import { ApiError } from "../utils/ApiError";
import { RequestStatus, RequestType, UserRole } from "../entities/enums";
import { NotificationService } from "./NotificationService";

export class RequestService {
  private readonly requestRepository = new SupportRequestRepository();
  private readonly userRepository = new UserRepository();
  private readonly notificationService = new NotificationService();

  async createRequest(data: {
    studentId: number;
    type: RequestType;
    description: string;
    attachment?: string;
  }) {
    const student = await this.userRepository.findById(data.studentId);
    if (!student || student.role !== UserRole.STUDENT) {
      throw new ApiError(400, "Invalid student account");
    }

    const request = this.requestRepository.create({
      student,
      type: data.type,
      description: data.description,
      attachment: data.attachment ?? null,
    });

    return this.requestRepository.save(request);
  }

  getStudentRequests(studentId: number) {
    return this.requestRepository.findForStudent(studentId);
  }

  getAllRequests() {
    return this.requestRepository.findAll();
  }

  async updateStatus(requestId: number, status: RequestStatus) {
    const request = await this.requestRepository.findById(requestId);
    if (!request) {
      throw new ApiError(404, "Request not found");
    }

    request.status = status;
    const updated = await this.requestRepository.save(request);

    await this.notificationService.createNotification(
      request.student.id,
      `Your request #${request.id} has been ${status}.`
    );

    return updated;
  }
}