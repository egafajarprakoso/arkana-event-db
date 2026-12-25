import { Controller, Get, Req, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { RequirePermissions } from "../auth/permissions.decorator";
import { PermissionsGuard } from "../auth/permissions.guard";
import { UsersService } from "./users.service";
@ApiTags("Users") @ApiBearerAuth() @UseGuards(JwtAuthGuard, PermissionsGuard) @Controller("users")
export class UsersController {
  constructor(private service: UsersService) {}
  @Get() @RequirePermissions("users.view") list(@Req() req: any) { return this.service.list(req.user.companyId); }
}
