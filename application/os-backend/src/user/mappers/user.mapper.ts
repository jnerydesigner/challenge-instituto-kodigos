import { User } from '@prisma/client';
import { UserEntity } from '../entities/user.entity';
import { generateCuid } from 'src/utils/generate-cuid.util';

export class UserMapper {
  static toPersistent(userEntity: UserEntity): User {
    return {
      email: userEntity.email,
      name: userEntity.name,
      passwordHash: userEntity.passwordHash,
      createdAt: userEntity.createdAt,
      updatedAt: userEntity.updatedAt,
      id: userEntity.id || generateCuid(),
    };
  }
  static toResponse(user: User): UserEntity {
    return {
      id: user.id,
      email: user.email,
      name: user.name,
      passwordHash: user.passwordHash,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}
