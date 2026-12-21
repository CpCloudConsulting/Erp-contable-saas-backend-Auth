import { Bonus, BonusRequest } from "../../../domain/models/stylist.models";
import { StylistRepositoryPort } from "../../../domain/ports/stylist-repository.port";

export class CreateStylistBonusUseCase {

    constructor(
        private readonly stylistPort: StylistRepositoryPort,
    ) { }

    async execute(companyId: string, sedeId: string, data: BonusRequest): Promise<Bonus> {
        const result = await this.stylistPort.createBonus(companyId, sedeId, data);
        return result;
    }

}