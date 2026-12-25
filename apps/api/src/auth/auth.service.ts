import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { PrismaService } from "../prisma.service";
import * as bcrypt from "bcryptjs";

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService, private jwt: JwtService) {}
  async login(email: string, password: string) {
    const user = await this.prisma.user.findUnique({
      where: { email },
      include: { company: true, branch: true, userRoles: { include: { role: { include: { permissions: { include: { permission: true } } } } } } }
    });
    if (!user || user.status !== "ACTIVE" || !(await bcrypt.compare(password, user.passwordHash))) {
      throw new UnauthorizedException("Email atau kata sandi tidak valid");
    }
    const permissions = [...new Set(user.userRoles.flatMap(ur => ur.role.permissions.map(rp => rp.permission.code)))];
    const roles = user.userRoles.map(ur => ur.role.code);
    const payload = { sub: user.id, email: user.email, companyId: user.companyId, branchId: user.branchId, roles, permissions };
    const accessToken = await this.jwt.signAsync(payload);
    await this.prisma.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });
    await this.prisma.auditLog.create({ data: { userId: user.id, action: "LOGIN", entity: "User", entityId: user.id } });
    return {
      accessToken,
      user: { id: user.id, name: user.name, email: user.email, company: user.company.name, branch: user.branch?.name ?? null, roles, permissions }
    };
  }
}
