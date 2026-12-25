import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor() {
    // Prisma CLI/migrations use DATABASE_URL (direct connection).
    // Runtime traffic on Vercel uses DATABASE_URL_POOLED when provided.
    super({
      datasourceUrl: process.env.DATABASE_URL_POOLED || process.env.DATABASE_URL,
    });
  }

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
