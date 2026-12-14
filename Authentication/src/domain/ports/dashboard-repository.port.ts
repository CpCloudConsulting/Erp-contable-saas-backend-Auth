import { 
  AppointmentDashboard, 
  BirthdayDashboard, 
  DashboardSummary, 
  PaymentChartData, 
  SalesChartData, 
  TopProductDashboard } from "../models/dashboard.models";



export interface DashboardRepositoryPort {

  getSummary(companyId: string, sedeId: string): Promise<DashboardSummary>;
  getSalesChart(companyId: string, sedeId: string): Promise<SalesChartData[]>;
  getNextAppointments(companyId: string, sedeId: string): Promise<AppointmentDashboard[]>;
  getBirthdays(companyId: string): Promise<BirthdayDashboard[]>;
  getTopProducts(companyId: string, sedeId: string): Promise<TopProductDashboard[]>;
  getPaymentChart(companyId: string, sedeId: string): Promise<PaymentChartData[]>;
}