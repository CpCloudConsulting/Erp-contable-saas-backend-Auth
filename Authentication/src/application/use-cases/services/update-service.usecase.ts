import { ServicesResponse, UpdateServicesRequest } from "../../../domain/models/services.models";
import { ServicesRepositoryPort } from "../../../domain/ports/services-repository.port";

export class UpdateServiceUseCase {

    constructor(
        private readonly servicePort: ServicesRepositoryPort,
    ) { }

    async execute(companyId: string, sedeId: string, data: UpdateServicesRequest): Promise<ServicesResponse> {
        const res = await this.servicePort.updateService(companyId, sedeId, data);
        return res;
    }

}