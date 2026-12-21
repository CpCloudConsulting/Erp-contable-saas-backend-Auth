
import { Payment, PaymentRequest } from "../../../domain/models/stylist.models";
import { StylistRepositoryPort } from "../../../domain/ports/stylist-repository.port";

export class CreateStylistPaymentUseCase {

    constructor(
        private readonly stylistPort: StylistRepositoryPort,
    ) { }

    async execute(companyId: string, sedeId: string, data: PaymentRequest): Promise<Payment> {
        const result = await this.stylistPort.createPayment(companyId, sedeId, data);
        return result;
    }

}