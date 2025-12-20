import { Global, Module } from "@nestjs/common";
import { PrismaService } from "./prisma/prisma.service";
import { USER_REPOSITORY } from "src/user/interfaces/users.repository";
import { UserPrismaRepository } from "./repositories/user-prisma.repository";


@Global()
@Module({
    providers: [PrismaService, {
        provide: USER_REPOSITORY,
        useFactory: (prisma: PrismaService) => {
            return new UserPrismaRepository(prisma)
        },
        inject: [PrismaService]
    }],
    exports: [PrismaService, USER_REPOSITORY]
})
export class DatabaseModule { }