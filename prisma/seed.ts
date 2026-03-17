import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash("admin123", 10);

  await prisma.user.upsert({
    where: { email: "admin@pawrescue.org" },
    update: {},
    create: {
      email: "admin@pawrescue.org",
      name: "Admin",
      password: hashedPassword,
    },
  });

  console.log("Seeded admin user: admin@pawrescue.org / admin123");
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
