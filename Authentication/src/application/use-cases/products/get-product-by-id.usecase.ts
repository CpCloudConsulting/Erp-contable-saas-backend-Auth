import { ProductResponse } from "../../../domain/models/products.models";
import { ProductRepositoryPort } from "../../../domain/ports/product-repository.port";

export class GetProductByIdUseCase {

    constructor(
        private readonly productPort: ProductRepositoryPort,
    ) { }

    async execute(companyId: string, sedeId: string, id: string): Promise<ProductResponse> {
        const res = await this.productPort.findById(companyId, sedeId, id);
        return res;
    }

}