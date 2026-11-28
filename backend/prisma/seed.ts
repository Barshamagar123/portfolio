import {prisma} from '../src/config/prisma'
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

dotenv.config();



async function main() {
  const email = "admin@portfoliohub.com";
  const plainPassword = "SuperAdmin@123"; // ⚠️ change this after first login

  const existing = await prisma.user.findUnique({ where: { email } });

  if (existing) {
    console.log("ℹ️  Superadmin already exists:", email);
    return;
  }

  const passwordHash = await bcrypt.hash(plainPassword, 10);

  const admin = await prisma.user.create({
    data: {
      email,
      passwordHash,
      role: "SUPERADMIN",
      mustChangePassword: false, // superadmin can log in immediately
      username: "admin",
    },
  });

  console.log("✅ Superadmin created successfully");
  console.log("   Email:    ", email);
  console.log("   Password: ", plainPassword);
  console.log("   ID:       ", admin.id);
}

main()
  .catch((err) => {
    console.error("❌ Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });