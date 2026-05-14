import { MoreThanOrEqual } from "typeorm";
import { AppDataSource } from "../config/data-source";
import { Appointment } from "../entities/Appointment";

export class AppointmentRepository {
  private readonly repo = AppDataSource.getRepository(Appointment);

  create(data: Partial<Appointment>) {
    return this.repo.create(data);
  }

  save(appointment: Appointment) {
    return this.repo.save(appointment);
  }

  findById(id: number) {
    return this.repo.findOne({
      where: { id },
      relations: { student: true, staff: true },
    });
  }

  findForUser(userId: number) {
    return this.repo.find({
      where: [{ student: { id: userId } }, { staff: { id: userId } }],
      relations: { student: true, staff: true },
      order: { appointmentDate: "ASC" },
    });
  }

  countActive() {
    return this.repo.count({ where: { appointmentDate: MoreThanOrEqual(new Date()) } });
  }
}