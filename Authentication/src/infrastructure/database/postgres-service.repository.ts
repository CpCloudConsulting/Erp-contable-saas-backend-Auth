import { PoolClient } from "pg";
import { ServicesRepositoryPort } from "../../domain/ports/services-repository.port";
import { ServicesRequest, ServicesResponse, UpdateServicesRequest } from "../../domain/models/services.models";

export class PostgresServiceRepository implements ServicesRepositoryPort {

  constructor(
    private readonly client: PoolClient
  ) { }

  async list(companyId: string, sedeId: string): Promise<ServicesResponse[]> {
    const query = 'SELECT * FROM core.list_services_by_sede($1, $2)';
    const result = await this.client.query(query, [companyId, sedeId,]);

    return result.rows.map((row) => ({
      id: row.id,
      name: row.name,
      description: row.description,
      durationMinutes: Number(row.duration_minutes),
      price: Number(row.price),
      commission: Number(row.commission_percentage),
      active: row.active,
    }));
  }


  async create(service: ServicesRequest): Promise<boolean> {
    const query = 'SELECT core.create_services($1, $2, $3, $4, $5, $6, $7, $8, NULL) AS service_id';
    const result = await this.client.query(query, [service.companyId, service.name, service.description, service.active, service.sedeId, service.price, service.durationMinutes, service.commission]);
    return result.rows[0]?.service_id != null;
  }

  async findById(
  companyId: string,
  sedeId: string,
  id: string
): Promise<ServicesResponse> {

  const query = `
    SELECT core.get_service_by_id($1, $2, $3) AS service
  `;

  const result = await this.client.query(query, [
    companyId,
    sedeId,
    id
  ]);

  const service = result.rows[0]?.service;

  if (!service) {
    throw new Error('Service not found');
  }

  return {
    id: service.id,
    name: service.name,
    description: service.description,
    durationMinutes: Number(service.durationMinutes),
    commission: Number(service.commission),
    price: Number(service.price),
    active: service.active,
  };
}


async updateService(companyId: string, sedeId: string, data: UpdateServicesRequest): Promise<ServicesResponse> {
    const query = `SELECT core.update_service_by_id($1, $2, $3) AS service`;
    const result = await this.client.query(query, [companyId, sedeId, data]);
    const service = result.rows[0]?.service;

    if (!service) {
      throw new Error('service not found');
    }

    return {
      id: service.id,
      name: service.name,
      description: service.description,
      durationMinutes: service.duration,
      price: service.price,
      commission: service.commision,
      active: service.active,
    };
  }


}