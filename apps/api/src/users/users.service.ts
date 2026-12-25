import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma.service";
@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}
  list(companyId: string) {
    return this.prisma.user.findMany({
      where: { companyId }, select: { id: true, name: true, email: true, status: true, createdAt: true, branch: { select: { name: true } }, userRoles: { include: { role: true } } },
      orderBy: { createdAt: "desc" }
    });
  }
}
