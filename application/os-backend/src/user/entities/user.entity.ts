import * as bcrypt from 'bcrypt';

export class UserEntity {
    id?: number;
    email: string;
    name: string | null;
    passwordHash: string;
    createdAt: Date;
    updatedAt: Date;
    constructor(email: string, name: string | null, passwordHash: string, createdAt: Date, updatedAt: Date, id?: number) {
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.email = email;
        this.name = name;
        this.passwordHash = passwordHash;
        this.id = id;
    }

    static create(email: string, name: string | null, password: string) {
        const hash = bcrypt.hashSync(password, 10);
        const user = new UserEntity(email, name, hash, new Date(), new Date());
        return user;
    }
}