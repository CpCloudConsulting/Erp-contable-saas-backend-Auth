import { StylistEarningsDailyResponse } from "../../../domain/models/stylist.models";
import { StylistRepositoryPort } from "../../../domain/ports/stylist-repository.port";

export class GetStylistEarningsDailyUseCase {

    constructor(
        private readonly stylistPort: StylistRepositoryPort,
    ) { }

    async execute(companyId: string, sedeId: string, date: string): Promise<StylistEarningsDailyResponse> {
        const earnings = await this.stylistPort.getEarningsDaily(companyId, sedeId, date);
        return earnings;
    }

}