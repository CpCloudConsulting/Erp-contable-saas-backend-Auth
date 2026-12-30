import { ProductResponse, UpdateProductRequest } from "../../../domain/models/products.models";
import { ProductRepositoryPort } from "../../../domain/ports/product-repository.port";

export class UpdateProductUseCase {

    constructor(
        private readonly productPort: ProductRepositoryPort,
    ) { }

    async execute(companyId: string, sedeId: string, data: UpdateProductRequest): Promise<ProductResponse> {
        const res = await this.productPort.updateProduct(companyId, sedeId, data);
        return res;
    }

}