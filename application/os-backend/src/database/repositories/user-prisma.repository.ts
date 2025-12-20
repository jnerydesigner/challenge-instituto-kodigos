import { UserEntity } from 'src/user/entities/user.entity';
import { UsersRepository } from 'src/user/interfaces/users.repository';
import { PrismaService } from '../prisma/prisma.service';
import { User } from '@prisma/client';
import { UserMapper } from 'src/user/mappers/user.mapper';

export class UserPrismaRepository implements UsersRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<UserEntity[]> {
    const users = await this.prisma.user.findMany();
    return users.map((user) => UserMapper.toPersistent(user));
  }
  async createUser(
    email: string,
    name: string,
    password: string,
  ): Promise<UserEntity> {
    const entity = UserMapper.toPersistent(
      this.fromEntityCreate(email, name, password),
    );

    const userCreated = await this.prisma.user.create({
      data: entity,
    });

    if (!userCreated) {
      throw new Error('User not created');
    }

    return UserMapper.toResponse(userCreated);
  }

  async findById(id: string): Promise<UserEntity | null> {
    console.log('Finding user by id:', id);
    const user = await this.prisma.user.findFirst({
      where: {
        id,
      },
    });

    if (!user) {
      return null;
    }

    return this.fromEntityResponse(user);
  }

  private fromEntityCreate(email: string, name: string, password: string) {
    return UserEntity.create(email, name, password);
  }

  private fromEntityResponse(userEntity: User): UserEntity {
    return {
      id: userEntity.id,
      email: userEntity.email,
      name: userEntity.name,
      passwordHash: userEntity.passwordHash,
      createdAt: userEntity.createdAt,
      updatedAt: userEntity.updatedAt,
    };
  }
}
