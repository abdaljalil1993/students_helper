import { Like } from "typeorm";
import { AppDataSource } from "../config/data-source";
import { FAQ } from "../entities/FAQ";

export class FAQRepository {
  private readonly repo = AppDataSource.getRepository(FAQ);

  create(data: Partial<FAQ>) {
    return this.repo.create(data);
  }

  save(faq: FAQ) {
    return this.repo.save(faq);
  }

  findById(id: number) {
    return this.repo.findOne({ where: { id } });
  }

  findAll() {
    return this.repo.find({ order: { createdAt: "DESC" } });
  }

  findAnswered() {
    return this.repo.find({
      where: { isAnswered: true },
      order: { updatedAt: "DESC" },
    });
  }

  findPending() {
    return this.repo.find({
      where: { isAnswered: false },
      order: { createdAt: "DESC" },
    });
  }

  async remove(faq: FAQ) {
    await this.repo.remove(faq);
  }

  search(query: string) {
    return this.repo.find({
      where: [{ question: Like(`%${query}%`) }, { answer: Like(`%${query}%`) }],
      take: 20,
    });
  }

  searchAnswered(query: string) {
    return this.repo
      .createQueryBuilder("faq")
      .where("faq.isAnswered = :isAnswered", { isAnswered: true })
      .andWhere("(faq.question LIKE :q OR faq.answer LIKE :q)", { q: `%${query}%` })
      .orderBy("faq.updatedAt", "DESC")
      .take(20)
      .getMany();
  }
}