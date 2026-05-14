import { FAQRepository } from "../repositories/FAQRepository";
import { ApiError } from "../utils/ApiError";

export class FAQService {
  private readonly faqRepository = new FAQRepository();

  createFAQ(data: { question: string; answer: string; category: string }) {
    const faq = this.faqRepository.create({
      ...data,
      isAnswered: true,
      askedByName: null,
      answeredByName: "Admin",
      answeredAt: new Date(),
    });
    return this.faqRepository.save(faq);
  }

  submitQuestion(data: { question: string; category: string; askedByName: string }) {
    const faq = this.faqRepository.create({
      question: data.question,
      category: data.category,
      answer: null,
      isAnswered: false,
      askedByName: data.askedByName,
      answeredByName: null,
      answeredAt: null,
    });
    return this.faqRepository.save(faq);
  }

  getAllFAQs() {
    return this.faqRepository.findAll();
  }

  getPublicFAQs() {
    return this.faqRepository.findAnswered();
  }

  getPendingFAQs() {
    return this.faqRepository.findPending();
  }

  searchFAQs(query: string) {
    return this.faqRepository.searchAnswered(query);
  }

  searchAllFAQs(query: string) {
    return this.faqRepository.search(query);
  }

  async answerQuestion(id: number, data: { answer: string; category?: string; answeredByName: string }) {
    const faq = await this.faqRepository.findById(id);
    if (!faq) {
      throw new ApiError(404, "FAQ question not found");
    }

    faq.answer = data.answer;
    faq.category = data.category ?? faq.category;
    faq.isAnswered = true;
    faq.answeredByName = data.answeredByName;
    faq.answeredAt = new Date();

    return this.faqRepository.save(faq);
  }

  async updateFAQ(id: number, data: { question?: string; answer?: string; category?: string }) {
    const faq = await this.faqRepository.findById(id);
    if (!faq) {
      throw new ApiError(404, "FAQ not found");
    }

    faq.question = data.question ?? faq.question;
    faq.answer = data.answer ?? faq.answer;
    faq.category = data.category ?? faq.category;

    return this.faqRepository.save(faq);
  }

  async deleteFAQ(id: number) {
    const faq = await this.faqRepository.findById(id);
    if (!faq) {
      throw new ApiError(404, "FAQ not found");
    }
    await this.faqRepository.remove(faq);
    return { success: true };
  }
}