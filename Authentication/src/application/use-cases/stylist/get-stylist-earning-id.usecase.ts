import { StylistEarningsByIdResponse } from "../../../domain/models/stylist.models";
import { StylistRepositoryPort } from "../../../domain/ports/stylist-repository.port";

export class GetStylistEarningsByIdUseCase {

    constructor(
        private readonly stylistPort: StylistRepositoryPort,
    ) { }

    async execute(companyId: string, sedeId: string, id: string, date: string): Promise<StylistEarningsByIdResponse> {
        const earnings = await this.stylistPort.getEarningsById(companyId, sedeId, id, date);
        return earnings;
    }

}