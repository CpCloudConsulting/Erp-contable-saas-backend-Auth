import { ServicesRequest, ServicesResponse } from "../models/services.models";

export interface ServicesRepositoryPort {

  create(client: ServicesRequest): Promise<boolean>;
  list(companyId: string, sedeId: string): Promise<ServicesResponse[]>;
  findById(companyId: string, sedeId: string, id: string): Promise<ServicesResponse>;
}