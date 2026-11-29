import { DashboardRepositoryPort } from "../../../domain/ports/dashboard-repository.port";

export class GetDashboardUseCase {

  constructor(
    private readonly dashboardRepository: DashboardRepositoryPort
  ) {}

  async execute(sedeId: string) {

    const [
      summary,
      salesChart,
      //nextAppointments,
      //birthdays,
      topProducts,
      paymentChart
    ] = await Promise.all([
      this.dashboardRepository.getSummary(sedeId),
      this.dashboardRepository.getSalesChart(sedeId),
      //this.dashboardRepository.getNextAppointments(sedeId),
      //this.dashboardRepository.getBirthdays(sedeId),
      this.dashboardRepository.getTopProducts(sedeId),
      this.dashboardRepository.getPaymentChart(sedeId)
    ]);

    return {
      summary,
      salesChart,
      //nextAppointments,
      //birthdays,
      topProducts,
      paymentChart
    };
  }
}