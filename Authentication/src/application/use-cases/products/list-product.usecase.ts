import { ProductResponse } from "../../../domain/models/products.models";
import { ProductRepositoryPort } from "../../../domain/ports/product-repository.port";

export class ListProductUseCase {

    constructor(
        private readonly productPort: ProductRepositoryPort,
    ) { }

    async execute(companyId: string, sedeId: string): Promise<ProductResponse[]> {
        const res = await this.productPort.list(companyId, sedeId);
        return res;
    }

}