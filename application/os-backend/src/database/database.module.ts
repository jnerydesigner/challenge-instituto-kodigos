import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';
import { prismaRepositoriesProviders } from './prisma/repositories.provider';

@Global()
@Module({
  providers: [PrismaService, ...prismaRepositoriesProviders],
  exports: [PrismaService, ...prismaRepositoriesProviders],
})
export class DatabaseModule {}
