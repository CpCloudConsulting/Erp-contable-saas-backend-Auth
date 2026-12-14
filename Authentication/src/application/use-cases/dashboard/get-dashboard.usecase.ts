import { DashboardRepositoryPort } from "../../../domain/ports/dashboard-repository.port";

export class GetDashboardUseCase {

  constructor(
    private readonly dashboardRepository: DashboardRepositoryPort
  ) {}

  async execute(companyId: string, sedeId: string) {

    const [
      summary,
      salesChart,
      birthdays,
      topProducts,
      paymentChart,
      //nextAppointments
    ] = await Promise.all([
      this.dashboardRepository.getSummary(companyId, sedeId),
      this.dashboardRepository.getSalesChart(companyId, sedeId),
      this.dashboardRepository.getBirthdays(companyId),
      this.dashboardRepository.getTopProducts(companyId, sedeId),
      this.dashboardRepository.getPaymentChart(companyId, sedeId),
      //this.dashboardRepository.getNextAppointments(companyId, sedeId)
    ]);

    return {
      summary,
      salesChart,
      birthdays,
      topProducts,
      paymentChart,
      //nextAppointments
    };
  }
}