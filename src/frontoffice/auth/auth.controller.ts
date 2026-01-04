import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Request,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthResponseDto, LoginDto, RegisterDto } from './dto/auth.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { UserResource } from 'src/resources/user.resource';
import { ApiSuccessResponse } from 'src/decorators/api-response.decorator';
import type { RequestWithAuthDto } from 'src/dtos/request-with-user.dto';
import { JwtRefreshAuthGuard } from 'src/guards/jwt-refresh-auth.guard';

@ApiBearerAuth('accessToken')
@ApiTags('Frontoffice')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @ApiSuccessResponse(AuthResponseDto)
  @Post('login')
  login(@Body() payload: LoginDto) {
    return this.authService.login(payload);
  }

  @Get('refresh-token')
  @UseGuards(JwtRefreshAuthGuard)
  refreshToken(@Request() req: RequestWithAuthDto) {
    return this.authService.refreshToken(req.user);
  }

  @Get(':username')
  findOne(@Param('username') username: string) {
    return this.authService.findOne({ username });
  }

  @ApiSuccessResponse(UserResource)
  @Post('register')
  register(@Body() payload: RegisterDto) {
    return this.authService.register(payload);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.authService.remove(+id);
  }
}
