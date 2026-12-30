import { ServicesRequest, ServicesResponse, UpdateServicesRequest } from "../models/services.models";

export interface ServicesRepositoryPort {

  create(client: ServicesRequest): Promise<boolean>;
  list(companyId: string, sedeId: string): Promise<ServicesResponse[]>;
  findById(companyId: string, sedeId: string, id: string): Promise<ServicesResponse>;
  updateService(companyId: string, sedeId: string, data: UpdateServicesRequest): Promise<ServicesResponse>;
}