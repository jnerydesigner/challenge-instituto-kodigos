import { UserEntity } from "src/user/entities/user.entity";
import { UsersRepository } from "src/user/interfaces/users.repository";
import { PrismaService } from "../prisma/prisma.service";

export class UserPrismaRepository implements UsersRepository {
    constructor(private readonly prisma: PrismaService) { }

    async findAll(): Promise<UserEntity[]> {
        const users = await this.prisma.user.findMany();
        return users.map(user => new UserEntity(
            user.email,
            user.name,
            user.passwordHash,
            user.createdAt,
            user.updatedAt,
            user.id
        ));
    }
    async createUser(email: string, name: string, password: string): Promise<UserEntity> {
        const userEntity = UserEntity.create(email, name, password);
        const userCreated = await this.prisma.user.create({
            data: {
                email: userEntity.email,
                name: userEntity.name,
                passwordHash: userEntity.passwordHash,
                createdAt: userEntity.createdAt,
                updatedAt: userEntity.updatedAt
            }
        });

        if (!userCreated) {
            throw new Error("User not created");
        }

        const userEntityCreated = new UserEntity(
            userCreated.email!,
            userCreated.name!,
            userCreated.passwordHash!,
            userCreated.createdAt,
            userCreated.updatedAt,
            userCreated.id!
        );
        return userEntityCreated;
    }
}