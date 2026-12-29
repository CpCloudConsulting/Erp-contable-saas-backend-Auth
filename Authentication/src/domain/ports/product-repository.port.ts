import { ProductRequest, ProductResponse } from "../models/products.models";

export interface ProductRepositoryPort {

  create(client: ProductRequest): Promise<boolean>;
  list(companyId: string, sedeId: string): Promise<ProductResponse[]>;
  findById(companyId: string, sedeId: string, id: string): Promise<ProductResponse>;
}