import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient()

async function main() {
    await prisma.$connect();
    console.log("✅ Database connected successfully");
    await prisma.$disconnect();
}

main().catch((e) => {
    console.error("❌ Failed to connect to the database", e);
    process.exit(1);
});

export default prisma
