import { ClientResponse } from "../../../domain/models/client.models";
import { ClientRepositoryPort } from "../../../domain/ports/client-repository.port";

export class GetClientByIdUseCase {

    constructor(
        private readonly clientPort: ClientRepositoryPort,
    ) { }

    async execute(companyId: string, sedeId: string, id: string): Promise<ClientResponse> {
        const res = await this.clientPort.findById(companyId, sedeId, id);
        return res;
    }

}