import { AppError } from "../../shared/app-error";
import { registerSchema } from "./auth-schemas";

import type {
    UserRepository,
    PublicUser
} from "../users/user-repository";

import type {
    PasswordHasher
} from "./password-hasher";

export class RegistrationService {

    constructor(
        private readonly users: UserRepository,
        private readonly passwordHasher: PasswordHasher
    ) {}

    async register(
        input: unknown
    ): Promise<PublicUser> {

        const data = registerSchema.parse(input);

        const passwordHash =
            await this.passwordHasher.hash(
                data.password
            );

        const user = await this.users.create({
            email: data.email,
            fullName: data.fullName,
            passwordHash
        });

        if (!user) {

            throw new AppError(
                409,
                "EMAIL_ALREADY_EXISTS",
                "Email already registered"
            );
        }

        return user;
    }
}
