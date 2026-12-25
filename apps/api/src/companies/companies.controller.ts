import { Body, Controller, Get, Post, Req, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { IsOptional, IsString, MinLength } from "class-validator";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { RequirePermissions } from "../auth/permissions.decorator";
import { PermissionsGuard } from "../auth/permissions.guard";
import { CompaniesService } from "./companies.service";
class CreateBranchDto {
  @IsString() @MinLength(2) name!: string;
  @IsString() @MinLength(2) code!: string;
  @IsOptional() @IsString() address?: string;
}
@ApiTags("Companies")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller("companies")
export class CompaniesController {
  constructor(private service: CompaniesService) {}
  @Get("current") @RequirePermissions("companies.view")
  current(@Req() req: any) { return this.service.list(req.user.companyId); }
  @Post("branches") @RequirePermissions("branches.manage")
  createBranch(@Req() req: any, @Body() body: CreateBranchDto) { return this.service.createBranch(req.user.companyId, body); }
}
