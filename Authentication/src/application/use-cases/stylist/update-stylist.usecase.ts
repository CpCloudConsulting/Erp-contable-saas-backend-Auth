import { StylistResponse, UpdateStylistRequest } from "../../../domain/models/stylist.models";
import { StylistRepositoryPort } from "../../../domain/ports/stylist-repository.port";

export class UpdateStylistUseCase {

    constructor(
        private readonly stylistPort: StylistRepositoryPort,
    ) { }

    async execute(companyId: string, sedeId: string, data: UpdateStylistRequest): Promise<StylistResponse> {
        const res = await this.stylistPort.updateStylist(companyId, sedeId, data);
        return res;
    }

}