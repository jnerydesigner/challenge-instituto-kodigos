import { Inject, Injectable } from '@nestjs/common';
import {
  USER_REPOSITORY,
  type UsersRepository,
} from './interfaces/users.repository';
import { UserEntity } from './entities/user.entity';
import { UserCreteDto } from './dtos/user-create.dto';

@Injectable()
export class UsersService {
  constructor(
    @Inject(USER_REPOSITORY) private readonly userRepository: UsersRepository,
  ) {}

  async findAll(): Promise<UserEntity[]> {
    return this.userRepository.findAll();
  }

  async create(userDto: UserCreteDto) {
    const user = UserEntity.create(
      userDto.email,
      userDto.name,
      userDto.password,
    );
    return this.userRepository.createUser(
      user.email,
      user.name!,
      user.passwordHash,
    );
  }

  async findById(id: string) {
    return this.userRepository.findById(id);
  }
}
