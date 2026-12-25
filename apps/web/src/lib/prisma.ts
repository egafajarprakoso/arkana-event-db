import { PrismaClient } from "@prisma/client";
const globalForPrisma = globalThis as unknown as { arkanaPrisma?: PrismaClient };
export const prisma = globalForPrisma.arkanaPrisma ?? new PrismaClient({
  datasourceUrl: process.env.DATABASE_URL_POOLED || process.env.DATABASE_URL,
  log: process.env.NODE_ENV === "development" ? ["error","warn"] : ["error"],
});
if (process.env.NODE_ENV !== "production") globalForPrisma.arkanaPrisma = prisma;
