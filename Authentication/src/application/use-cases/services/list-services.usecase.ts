import { ServicesResponse } from "../../../domain/models/services.models";
import { ServicesRepositoryPort } from "../../../domain/ports/services-repository.port";

export class ListServicesUseCase {

    constructor(
        private readonly servicesPort: ServicesRepositoryPort,
    ) { }

    async execute(companyId: string, sedeId: string): Promise<ServicesResponse[]> {
        const res = await this.servicesPort.list(companyId, sedeId);
        return res;
    }

}