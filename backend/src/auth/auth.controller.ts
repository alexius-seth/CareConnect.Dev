import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { IsEmail, IsString, MinLength } from 'class-validator';
import type { Request, Response } from 'express';
import { AuthService, SESSION_COOKIE_NAME } from './auth.service';
import { RequestWithUser } from './auth.types';
import { SessionAuthGuard } from './session-auth.guard';

class LoginDto {
  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(1)
  password!: string;
}

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(
    @Body() dto: LoginDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const session = this.authService.login(dto.email, dto.password);
    const isProd = process.env.NODE_ENV === 'production';

    res.cookie(SESSION_COOKIE_NAME, session.token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: isProd,
      path: '/',
      expires: new Date(session.expiresAt),
    });

    return { user: session.user };
  }

  @Get('me')
  @UseGuards(SessionAuthGuard)
  me(@Req() req: Request & RequestWithUser) {
    return { user: req.user };
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @UseGuards(SessionAuthGuard)
  logout(
    @Req() req: Request & RequestWithUser,
    @Res({ passthrough: true }) res: Response,
  ) {
    this.authService.logout(req.sessionToken);
    res.clearCookie(SESSION_COOKIE_NAME, { path: '/' });
    return { ok: true };
  }
}