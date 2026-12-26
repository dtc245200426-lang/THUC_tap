interface UserRepository {
    findById(id: number): string;
}

class PostgresUserRepository implements UserRepository {
    findById(id: number): string {
        return `PostgreSQL user ID: ${id}`;
    }
}

class MongoUserRepository implements UserRepository {
    findById(id: number): string {
        return `MongoDB user ID: ${id}`;
    }
}

class UserController {
    constructor(
        private readonly userRepository: UserRepository
    ) {}

    getUser(id: number): void {
        console.log(this.userRepository.findById(id));
    }
}

const postgresRepository = new PostgresUserRepository();

const postgresController = new UserController(
    postgresRepository
);

postgresController.getUser(1);

const mongoRepository = new MongoUserRepository();

const mongoController = new UserController(
    mongoRepository
);

mongoController.getUser(2);

export {};