import { Body, Controller, Get, Post, Req, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { IsEmail, IsString, MinLength } from "class-validator";
import { AuthService } from "./auth.service";
import { JwtAuthGuard } from "./jwt-auth.guard";

class LoginDto {
  @IsEmail() email!: string;
  @IsString() @MinLength(8) password!: string;
}
@ApiTags("Authentication")
@Controller("auth")
export class AuthController {
  constructor(private auth: AuthService) {}
  @Post("login") login(@Body() body: LoginDto) { return this.auth.login(body.email, body.password); }
  @Get("me") @ApiBearerAuth() @UseGuards(JwtAuthGuard) me(@Req() req: any) { return { user: req.user }; }
}
