import { Module } from "@nestjs/common";
import { UsersController } from "./users.controller";
import { UsersService } from "./users.service";
import { PrismaService } from "../prisma.service";
import { AuthModule } from "../auth/auth.module";
import { PermissionsGuard } from "../auth/permissions.guard";
@Module({ imports: [AuthModule], controllers: [UsersController], providers: [UsersService, PrismaService, PermissionsGuard] })
export class UsersModule {}
