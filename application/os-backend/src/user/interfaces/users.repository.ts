import { UserEntity } from '../entities/user.entity';

export interface UsersRepository {
  findAll(): Promise<UserEntity[]>;
  createUser(
    email: string,
    name: string,
    password: string,
  ): Promise<UserEntity>;
  findById(id: string): Promise<UserEntity | null>;
}

export const USER_REPOSITORY = 'USER_REPOSITORY';
