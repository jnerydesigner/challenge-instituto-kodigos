import { Provider } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import {
  USER_REPOSITORY,
  UsersRepository,
} from '@root/user/interfaces/users.repository';
import { UserPrismaRepository } from '../repositories/user-prisma.repository';

export const prismaRepositoriesProviders: Provider[] = [
  {
    provide: USER_REPOSITORY,
    useFactory: (prisma: PrismaService): UsersRepository => {
      return new UserPrismaRepository(prisma);
    },
    inject: [PrismaService],
  },
];
