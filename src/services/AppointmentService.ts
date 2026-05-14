import { AppointmentRepository } from "../repositories/AppointmentRepository";
import { UserRepository } from "../repositories/UserRepository";
import { ApiError } from "../utils/ApiError";
import { AppointmentStatus, UserRole } from "../entities/enums";
import { NotificationService } from "./NotificationService";

export class AppointmentService {
  private readonly appointmentRepository = new AppointmentRepository();
  private readonly userRepository = new UserRepository();
  private readonly notificationService = new NotificationService();

  async createAppointment(data: {
    studentId: number;
    staffId: number;
    appointmentDate: string;
    reason: string;
  }) {
    const [student, staff] = await Promise.all([
      this.userRepository.findById(data.studentId),
      this.userRepository.findById(data.staffId),
    ]);

    if (!student || student.role !== UserRole.STUDENT) {
      throw new ApiError(400, "Invalid student account");
    }

    if (!staff || staff.role === UserRole.STUDENT) {
      throw new ApiError(400, "Invalid staff account");
    }

    const appointment = this.appointmentRepository.create({
      student,
      staff,
      appointmentDate: new Date(data.appointmentDate),
      reason: data.reason,
    });

    const saved = await this.appointmentRepository.save(appointment);
    await this.notificationService.createNotification(
      staff.id,
      `New appointment request from ${student.fullName} for ${saved.appointmentDate.toISOString()}`
    );

    return saved;
  }

  getMyAppointments(userId: number) {
    return this.appointmentRepository.findForUser(userId);
  }

  async updateStatus(appointmentId: number, status: AppointmentStatus) {
    const appointment = await this.appointmentRepository.findById(appointmentId);
    if (!appointment) {
      throw new ApiError(404, "Appointment not found");
    }

    appointment.status = status;
    const updated = await this.appointmentRepository.save(appointment);

    await this.notificationService.createNotification(
      appointment.student.id,
      `Your appointment #${appointment.id} is now ${status}.`
    );

    return updated;
  }
}