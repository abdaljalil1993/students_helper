import { Request, Response } from "express";
import { FAQService } from "../services/FAQService";

export class FAQController {
  private readonly faqService = new FAQService();

  createFAQ = async (req: Request, res: Response) => {
    const faq = await this.faqService.createFAQ(req.body);
    res.status(201).json({ success: true, data: faq });
  };

  getAllFAQs = async (_req: Request, res: Response) => {
    const faqs = await this.faqService.getPublicFAQs();
    res.json({ success: true, data: faqs });
  };

  searchFAQs = async (req: Request, res: Response) => {
    const query = String(req.query.q ?? "").trim();
    const faqs = await this.faqService.searchFAQs(query);
    res.json({ success: true, data: faqs });
  };

  submitQuestion = async (req: Request, res: Response) => {
    const faq = await this.faqService.submitQuestion({
      question: req.body.question,
      category: req.body.category,
      askedByName: req.user?.email ?? "Student",
    });
    res.status(201).json({ success: true, data: faq });
  };

  answerQuestion = async (req: Request, res: Response) => {
    const faq = await this.faqService.answerQuestion(Number(req.params.id), {
      answer: req.body.answer,
      category: req.body.category,
      answeredByName: req.user?.email ?? "Admin",
    });
    res.json({ success: true, data: faq });
  };

  updateFAQ = async (req: Request, res: Response) => {
    const faq = await this.faqService.updateFAQ(Number(req.params.id), req.body);
    res.json({ success: true, data: faq });
  };

  deleteFAQ = async (req: Request, res: Response) => {
    const result = await this.faqService.deleteFAQ(Number(req.params.id));
    res.json({ success: true, data: result });
  };
}