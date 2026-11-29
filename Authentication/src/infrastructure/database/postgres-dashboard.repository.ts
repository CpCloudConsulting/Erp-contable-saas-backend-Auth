import { PoolClient } from "pg";
import { DashboardRepositoryPort } from "../../domain/ports/dashboard-repository.port";
import { 
  AppointmentDashboard, 
  BirthdayDashboard, 
  DashboardSummary, 
  PaymentChartData, 
  SalesChartData, 
  TopProductDashboard } from "../../domain/models/dashboard.models";

export class PostgresDashboardRepository implements DashboardRepositoryPort {

  constructor(
    private readonly client: PoolClient
  ) { }

  async getSummary(sedeId: string): Promise<DashboardSummary> {
    const params: string[] = [];
    const sedeFilter = sedeId
      ? ` WHERE sede_id = $${params.push(sedeId)}`
      : "";
    const result = await this.client.query(
      `SELECT
        COUNT(*)::int AS "totalSales",
        COALESCE(SUM(total), 0)::numeric AS "totalRevenue",
        COUNT(DISTINCT customer_id)::int AS "totalCustomers"
      FROM sales${sedeFilter}`,
      params
    );

    return result.rows[0] ?? {
      totalSales: 0,
      totalRevenue: 0,
      totalCustomers: 0,
    };
  }

  async getSalesChart(sedeId: string): Promise<SalesChartData[]> {
    const params: string[] = [];
    const sedeFilter = sedeId
      ? ` AND sede_id = $${params.push(sedeId)}`
      : "";
    const result = await this.client.query(
      `SELECT
        created_at::date AS date,
        COALESCE(SUM(total), 0)::numeric AS total
      FROM sales
      WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'${sedeFilter}
      GROUP BY created_at::date
      ORDER BY created_at::date ASC`,
      params
    );
    return result.rows;
  }

  async getNextAppointments(sedeId: string): Promise<AppointmentDashboard[]> {
    const params: string[] = [];
    const sedeFilter = sedeId
      ? ` AND c.sede_id = $${params.push(sedeId)}`
      : "";
    const result = await this.client.query(
      `SELECT
        c.id,
        c.fecha_hora AS "fechaHora",
        c.estado,
        cl.nombre AS "customerName",
        cl.telefono AS phone
      FROM citas c
      LEFT JOIN clientes cl ON cl.id = c.cliente_id
      WHERE c.fecha_hora >= CURRENT_TIMESTAMP
        AND c.estado NOT IN ('cancelada', 'completada')${sedeFilter}
      ORDER BY c.fecha_hora ASC
      LIMIT 10`,
      params
    );
    return result.rows;
  }

  async getBirthdays(sedeId: string): Promise<BirthdayDashboard[]> {
    const params: string[] = [];
    const sedeFilter = sedeId
      ? ` AND sede_id = $${params.push(sedeId)}`
      : "";
    const result = await this.client.query(
      `SELECT id, name, last_name AS "lastName", phone, birth_date AS "birthDate"
      FROM clients
      WHERE EXTRACT(MONTH FROM birth_date) = EXTRACT(MONTH FROM CURRENT_DATE)
        AND EXTRACT(DAY FROM birth_date) = EXTRACT(DAY FROM CURRENT_DATE)
        ${sedeFilter}
      ORDER BY name ASC`,
      params
    );
    return result.rows;
  }

  async getTopProducts(sedeId: string): Promise<TopProductDashboard[]> {
    const params: string[] = [];
    const sedeFilter = sedeId
      ? ` AND v.sede_id = $${params.push(sedeId)}`
      : "";
    const result = await this.client.query(
      `SELECT
        p.id,
        p.name AS name,
        SUM(vd.quantity)::int AS quantity,
        SUM(vd.quantity * vd.unit_price)::numeric AS revenue
      FROM sale_items vd
      JOIN sales v ON v.id = vd.sale_id
      JOIN products p ON p.id = vd.item_id
      WHERE v.created_at >= CURRENT_DATE - INTERVAL '30 days'${sedeFilter}
      GROUP BY p.id, p.name
      ORDER BY quantity DESC
      LIMIT 10`,
      params
    );
    return result.rows;
  }

  async getPaymentChart(sedeId: string): Promise<PaymentChartData[]> {
    const params: string[] = [];
    const sedeFilter = sedeId
      ? ` AND sede_id = $${params.push(sedeId)}`
      : "";
    const result = await this.client.query(
      `SELECT
        COALESCE(payment_method, 'Sin especificar') AS method,
        COALESCE(SUM(total), 0)::numeric AS total
      FROM sales
      WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'${sedeFilter}
      GROUP BY payment_method
      ORDER BY total DESC`,
      params
    );
    return result.rows;
  }

}