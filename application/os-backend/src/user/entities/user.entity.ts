import * as bcrypt from 'bcrypt';
import { generateCuid } from 'src/utils/generate-cuid.util';

export class UserEntity {
  id: string;
  email: string;
  name: string | null;
  passwordHash: string;
  createdAt: Date;
  updatedAt: Date;
  constructor(
    email: string,
    name: string | null,
    passwordHash: string,
    createdAt: Date,
    updatedAt: Date,
    id?: string,
  ) {
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
    this.email = email;
    this.name = name;
    this.passwordHash = passwordHash;
    this.id = id || generateCuid();
  }

  static create(email: string, name: string | null, password: string) {
    const hash = bcrypt.hashSync(password, 10);
    const id = generateCuid();
    const user = new UserEntity(email, name, hash, new Date(), new Date(), id);
    return user;
  }
}
