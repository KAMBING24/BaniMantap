import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
const prisma = new PrismaClient();
async function main() {
  const users = [
    { email: "superadmin@banimantap.id", role: "SUPER_ADMIN", name: "Super Admin" },
    { email: "dewan@banimantap.id", role: "TIM_DEWAN", name: "Tim Dewan" },
    { email: "bongsor@banimantap.id", role: "TIM_BONGSOR", name: "Tim Bongsor" },
    { email: "aspirasi@banimantap.id", role: "TIM_ASPIRASI", name: "Tim Aspirasi" },
  ];
  for (const u of users) {
    const hash = await bcrypt.hash("banimantap123", 10);
    await prisma.user.upsert({ where: { email: u.email }, update: {}, create: { ...u, passwordHash: hash } });
  }
  console.log("Seed done");
}
main().finally(() => prisma.$disconnect());
