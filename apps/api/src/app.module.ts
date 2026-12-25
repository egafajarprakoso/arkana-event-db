import { Module } from "@nestjs/common";
import { PrismaService } from "./prisma.service";
import { AuthModule } from "./auth/auth.module";
import { CompaniesModule } from "./companies/companies.module";
import { UsersModule } from "./users/users.module";

@Module({ imports: [AuthModule, CompaniesModule, UsersModule], providers: [PrismaService], exports: [PrismaService] })
export class AppModule {}
