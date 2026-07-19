import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const hash = await bcrypt.hash("Password123!", 10);

  // Seed default admin
  const admin = await prisma.user.upsert({
    where: { email: "admin@edustream.com" },
    update: {},
    create: {
      email: "admin@edustream.com",
      passwordHash: hash,
      name: "Admin Moderator",
      role: Role.ADMIN,
    },
  });

  // Seed default instructor
  const instructor = await prisma.user.upsert({
    where: { email: "instructor@edustream.com" },
    update: {},
    create: {
      email: "instructor@edustream.com",
      passwordHash: hash,
      name: "Dr. Angela Yu",
      role: Role.INSTRUCTOR,
    },
  });

  console.log("Database parameters successfully seeded:", { admin, instructor });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
