import { PoolClient } from "pg";
import { DashboardRepositoryPort } from "../../domain/ports/dashboard-repository.port";
import {
  AppointmentDashboard,
  BirthdayDashboard,
  DashboardSummary,
  PaymentChartData,
  SalesChartData,
  TopProductDashboard
} from "../../domain/models/dashboard.models";

export class PostgresDashboardRepository implements DashboardRepositoryPort {

  constructor(
    private readonly client: PoolClient
  ) { }

  async getSummary(companyId: string, sedeId: string): Promise<DashboardSummary> {
    const query = 'SELECT * FROM core.get_dashboard_summary($1, $2)';
    const result = await this.client.query(query, [companyId, sedeId]);
    return result.rows[0] ?? {
      salesToday: 0,
      salesYesterday: 0,
      salesVariation: 0,
      appointmentsToday: 0,
      pendingAppointments: 0,
      activeClients: 0,
      productsInStock: 0,
      productsLowStock: 0,
    };
  }

  async getSalesChart(companyId: string, sedeId: string): Promise<SalesChartData[]> {
    const query = 'SELECT * FROM core.get_dashboard_sales_chart($1, $2)';
    const result = await this.client.query(query, [companyId, sedeId]);
    return result.rows ?? [];
  }

  async getNextAppointments(companyId: string, sedeId: string): Promise<AppointmentDashboard[]> {
    const query = 'SELECT * FROM core.get_dashboard_next_appointments($1, $2)';
    const result = await this.client.query(query, [companyId, sedeId]);
    return result.rows ?? [];
  }

  async getBirthdays(companyId: string): Promise<BirthdayDashboard[]> {
    const query = 'SELECT * FROM core.get_dashboard_birthdays($1)';
    const result = await this.client.query(query, [companyId]);
    return result.rows ?? [];
  }

  async getTopProducts(companyId: string, sedeId: string): Promise<TopProductDashboard[]> {
    const query = 'SELECT * FROM core.get_dashboard_top_products($1, $2)';
    const result = await this.client.query(query, [companyId, sedeId]);
    return result.rows ?? [];
  }

  async getPaymentChart(companyId: string, sedeId: string): Promise<PaymentChartData[]> {
    const query = 'SELECT * FROM core.get_dashboard_payment_chart($1, $2)';
    const result = await this.client.query(query, [companyId, sedeId]);
    return result.rows ?? [];
  }

}