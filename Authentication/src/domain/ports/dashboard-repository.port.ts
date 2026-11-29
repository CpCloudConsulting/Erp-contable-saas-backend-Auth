import { 
  AppointmentDashboard, 
  BirthdayDashboard, 
  DashboardSummary, 
  PaymentChartData, 
  SalesChartData, 
  TopProductDashboard } from "../models/dashboard.models";



export interface DashboardRepositoryPort {

  getSummary(sedeId: string): Promise<DashboardSummary>;
  getSalesChart(sedeId: string): Promise<SalesChartData[]>;
  getNextAppointments(sedeId: string): Promise<AppointmentDashboard[]>;
  getBirthdays(sedeId: string): Promise<BirthdayDashboard[]>;
  getTopProducts(sedeId: string): Promise<TopProductDashboard[]>;
  getPaymentChart(sedeId: string): Promise<PaymentChartData[]>;
}