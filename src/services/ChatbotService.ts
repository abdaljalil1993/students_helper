import { FAQService } from "./FAQService";

export class ChatbotService {
  private readonly faqService = new FAQService();

  async query(question: string) {
    const normalized = question.trim().toLowerCase();
    const keywordPool = normalized.split(/\s+/).filter((word) => word.length > 2);

    for (const keyword of keywordPool) {
      const matches = await this.faqService.searchFAQs(keyword);
      if (matches.length > 0 && matches[0].answer) {
        return {
          matched: true,
          answer: matches[0].answer,
          question: matches[0].question,
        };
      }
    }

    const broadMatches = await this.faqService.searchFAQs(normalized);
    if (broadMatches.length > 0 && broadMatches[0].answer) {
      return {
        matched: true,
        answer: broadMatches[0].answer,
        question: broadMatches[0].question,
      };
    }

    return {
      matched: false,
      answer: "Please contact support or create a ticket.",
    };
  }
}