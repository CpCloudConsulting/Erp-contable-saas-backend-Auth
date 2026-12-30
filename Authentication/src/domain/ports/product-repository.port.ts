import { ProductRequest, ProductResponse, UpdateProductRequest } from "../models/products.models";

export interface ProductRepositoryPort {

  create(client: ProductRequest): Promise<boolean>;
  list(companyId: string, sedeId: string): Promise<ProductResponse[]>;
  findById(companyId: string, sedeId: string, id: string): Promise<ProductResponse>;
  updateProduct(companyId: string, sedeId: string, data: UpdateProductRequest): Promise<ProductResponse>;
}