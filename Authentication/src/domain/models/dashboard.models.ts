export interface DashboardSummary {
  salesToday: number;
  salesYesterday: number;
  salesVariation: number;
  appointmentsToday: number;
  pendingAppointments: number;
  activeClients: number;
  productsInStock: number;
  productsLowStock: number;
}

export interface SalesChartData {
  date: string;
  total: number;
}

export interface AppointmentDashboard {
  id: string;
  time: string;
  clientName: string;
  serviceName: string;
  stylistName: string;
  status: string;
}

export interface BirthdayDashboard {
  id: string;
  clientName: string;
  birthday: string;
}

export interface TopProductDashboard {
  id: string;
  name: string;
  quantitySold: number;
  totalSold: number;
}

export interface PaymentChartData {
  method: string;
  total: number;
  percentage: number;
}
