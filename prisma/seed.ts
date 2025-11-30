import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash("Admin@123456", 10);

  const admin = await prisma.admin.upsert({
    where: { email: "admin@6biamv.mil.br" },
    update: {},
    create: {
      name: "Administrador",
      email: "admin@6biamv.mil.br",
      password: hashedPassword,
      role: "admin",
    },
  });

  console.log("✅ Admin criado com sucesso!");
  console.log("📧 Email: admin@6biamv.mil.br");
  console.log("🔑 Senha: Admin@123456");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
