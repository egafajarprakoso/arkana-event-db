import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma.service";
@Injectable()
export class CompaniesService {
  constructor(private prisma: PrismaService) {}
  list(companyId: string) {
    return this.prisma.company.findMany({ where: { id: companyId }, include: { branches: true }, orderBy: { name: "asc" } });
  }
  async createBranch(companyId: string, data: { name: string; code: string; address?: string }) {
    const company = await this.prisma.company.findUnique({ where: { id: companyId } });
    if (!company) throw new NotFoundException("Perusahaan tidak ditemukan");
    return this.prisma.branch.create({ data: { companyId, ...data } });
  }
}
