import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";
import { PrismaService } from "../prisma.service";
import { JwtAuthGuard } from "./jwt-auth.guard";
@Module({
  imports: [JwtModule.register({ secret: process.env.JWT_SECRET || "unsafe-development-secret-change-me", signOptions: { expiresIn: "8h" } })],
  controllers: [AuthController], providers: [AuthService, PrismaService, JwtAuthGuard], exports: [JwtModule, JwtAuthGuard]
})
export class AuthModule {}
