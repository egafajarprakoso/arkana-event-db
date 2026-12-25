import * as dotenv from "dotenv";
dotenv.config({ path: "../../.env" });
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const company = await prisma.company.upsert({
    where: { code: "ARKANA" },
    update: {},
    create: { name: "ARKANA EVENT", code: "ARKANA", email: "hello@arkanaevent.local" }
  });

  const branch = await prisma.branch.upsert({
    where: { companyId_code: { companyId: company.id, code: "HQ" } },
    update: {},
    create: { companyId: company.id, name: "Kantor Pusat", code: "HQ" }
  });

  const permissionCodes = [
    "dashboard.view", "users.view", "users.create", "users.update",
    "roles.view", "roles.manage", "companies.view", "companies.manage",
    "branches.view", "branches.manage"
  ];
  for (const code of permissionCodes) {
    const [module, action] = code.split(".");
    await prisma.permission.upsert({
      where: { code }, update: {}, create: { code, module, action }
    });
  }

  const adminRole = await prisma.role.upsert({
    where: { code: "SYSTEM_ADMIN" },
    update: {},
    create: { name: "Administrator Sistem", code: "SYSTEM_ADMIN", description: "Akses administrasi Phase 01" }
  });

  const permissions = await prisma.permission.findMany({ where: { code: { in: permissionCodes } } });
  for (const permission of permissions) {
    await prisma.rolePermission.upsert({
      where: { roleId_permissionId: { roleId: adminRole.id, permissionId: permission.id } },
      update: {},
      create: { roleId: adminRole.id, permissionId: permission.id }
    });
  }

  const passwordHash = await bcrypt.hash("ArkanaDev!2026", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@arkanaevent.local" },
    update: {},
    create: {
      companyId: company.id, branchId: branch.id, name: "Administrator ARKANA",
      email: "admin@arkanaevent.local", passwordHash
    }
  });

  await prisma.userRole.upsert({
    where: { userId_roleId_branchId: { userId: admin.id, roleId: adminRole.id, branchId: branch.id } },
    update: {},
    create: { userId: admin.id, roleId: adminRole.id, branchId: branch.id }
  });

  console.log("Seed selesai. Login: admin@arkanaevent.local / ArkanaDev!2026");
}

main().catch((error) => { console.error(error); process.exit(1); })
  .finally(async () => prisma.$disconnect());
