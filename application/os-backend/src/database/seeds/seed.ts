import "dotenv/config";
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg'
import { UsersData } from "./users.data";

import * as bcrypt from "bcrypt";

const url = process.env.DATABASE_URL;
const prisma = new PrismaClient({
    adapter: new PrismaPg(new Pool({
        connectionString: url,
    }))
});

async function main() {
    await prisma.$transaction(async (tx) => {
        await tx.user.deleteMany();
        await Promise.all(
            UsersData.map(async (user) => tx.user.create({
                data: {
                    email: user.email,
                    name: user.name,
                    passwordHash: await bcrypt.hash(user.password, 10),
                    createdAt: new Date(),
                    updatedAt: new Date(),
                }
            }))
        );
    })

}

main()
    .catch((e) => {
        console.error("Erro durante o seed:", e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });