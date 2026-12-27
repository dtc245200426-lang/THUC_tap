import bcrypt from "bcryptjs";

export interface PasswordHasher {

    hash(password: string): Promise<string>;

    verify(
        password: string,
        passwordHash: string
    ): Promise<boolean>;
}

export class BcryptPasswordHasher
    implements PasswordHasher {

    private readonly saltRounds = 12;

    async hash(password: string): Promise<string> {

        return bcrypt.hash(
            password,
            this.saltRounds
        );
    }

    async verify(
        password: string,
        passwordHash: string
    ): Promise<boolean> {

        return bcrypt.compare(
            password,
            passwordHash
        );
    }
}
