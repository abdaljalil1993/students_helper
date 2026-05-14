import { DashboardRepository } from "../repositories/DashboardRepository";
import { TicketRepository } from "../repositories/TicketRepository";
import { SupportRequestRepository } from "../repositories/SupportRequestRepository";
import { AppointmentRepository } from "../repositories/AppointmentRepository";

export class DashboardService {
  private readonly dashboardRepository = new DashboardRepository();
  private readonly ticketRepository = new TicketRepository();
  private readonly requestRepository = new SupportRequestRepository();
  private readonly appointmentRepository = new AppointmentRepository();

  async getStats() {
    const [
      totalUsers,
      ticketsByStatus,
      categories,
      pendingRequests,
      activeAppointments,
    ] = await Promise.all([
      this.dashboardRepository.countUsers(),
      this.ticketRepository.getStatusStats(),
      this.ticketRepository.getCategoryStats(),
      this.requestRepository.countPending(),
      this.appointmentRepository.countActive(),
    ]);

    return {
      totalUsers,
      ticketsByStatus,
      mostCommonTicketCategories: categories,
      pendingRequests,
      activeAppointments,
    };
  }
}