import { CreditNote, CreditNoteRequest } from "../../../domain/models/stylist.models";
import { StylistRepositoryPort } from "../../../domain/ports/stylist-repository.port";

export class CreateStylistCreditNoteUseCase {

    constructor(
        private readonly stylistPort: StylistRepositoryPort,
    ) { }

    async execute(companyId: string, sedeId: string, data: CreditNoteRequest): Promise<CreditNote> {
        const result = await this.stylistPort.createCreditNote(companyId, sedeId, data);
        return result;
    }

}