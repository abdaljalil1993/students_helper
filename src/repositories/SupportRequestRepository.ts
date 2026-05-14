import { AppDataSource } from "../config/data-source";
import { SupportRequest } from "../entities/SupportRequest";
import { RequestStatus } from "../entities/enums";

export class SupportRequestRepository {
  private readonly repo = AppDataSource.getRepository(SupportRequest);

  create(data: Partial<SupportRequest>) {
    return this.repo.create(data);
  }

  save(request: SupportRequest) {
    return this.repo.save(request);
  }

  findById(id: number) {
    return this.repo.findOne({ where: { id }, relations: { student: true } });
  }

  findForStudent(studentId: number) {
    return this.repo.find({
      where: { student: { id: studentId } },
      relations: { student: true },
      order: { createdAt: "DESC" },
    });
  }

  findAll() {
    return this.repo.find({ relations: { student: true }, order: { createdAt: "DESC" } });
  }

  countPending() {
    return this.repo.count({ where: { status: RequestStatus.PENDING } });
  }
}