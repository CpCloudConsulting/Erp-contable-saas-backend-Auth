import { StylistResponse } from "../../../domain/models/stylist.models";
import { StylistRepositoryPort } from "../../../domain/ports/stylist-repository.port";

export class GetStylistByIdUseCase {

    constructor(
        private readonly stylistPort: StylistRepositoryPort,
    ) { }

    async execute(companyId: string, sedeId: string, id: string): Promise<StylistResponse> {
        const res = await this.stylistPort.findById(companyId, sedeId, id);
        return res;
    }

}