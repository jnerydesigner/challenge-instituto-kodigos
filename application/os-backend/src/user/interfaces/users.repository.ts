import { UserEntity } from '../entities/user.entity';

export interface UsersRepository {
  findAll(): Promise<UserEntity[]>;
  createUser(
    email: string,
    name: string,
    password: string,
  ): Promise<UserEntity>;
}

export const USER_REPOSITORY = 'USER_REPOSITORY';
