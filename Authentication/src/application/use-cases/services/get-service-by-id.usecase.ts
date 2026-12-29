
import { ServicesResponse } from "../../../domain/models/services.models";
import { ServicesRepositoryPort } from "../../../domain/ports/services-repository.port";

export class GetServiceByIdUseCase {

    constructor(
        private readonly servicePort: ServicesRepositoryPort,
    ) { }

    async execute(companyId: string, sedeId: string, id: string): Promise<ServicesResponse> {
        const res = await this.servicePort.findById(companyId, sedeId, id);
        return res;
    }

}