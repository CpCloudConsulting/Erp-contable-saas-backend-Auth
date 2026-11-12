import { UserRepositoryPort } from "../../../domain/ports/user-repository.port";

export class VerifyActiveUserUseCase {

    constructor(
        private readonly userPort: UserRepositoryPort,
    ) { }

    async execute(userId: string): Promise<boolean> {
       return this.userPort.isUserActive(userId);
    }

}