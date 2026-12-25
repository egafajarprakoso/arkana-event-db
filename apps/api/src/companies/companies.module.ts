import { Module } from "@nestjs/common";
import { CompaniesController } from "./companies.controller";
import { CompaniesService } from "./companies.service";
import { PrismaService } from "../prisma.service";
import { AuthModule } from "../auth/auth.module";
import { PermissionsGuard } from "../auth/permissions.guard";
@Module({ imports: [AuthModule], controllers: [CompaniesController], providers: [CompaniesService, PrismaService, PermissionsGuard] })
export class CompaniesModule {}
