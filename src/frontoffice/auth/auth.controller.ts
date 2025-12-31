import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto, RegisterDto } from './dto/auth.dto';
import { ApiExtraModels, ApiTags } from '@nestjs/swagger';
import { CustomApiResponseDto } from 'src/dtos/api-response.dto';
import { UserResource, UserResponseDto } from 'src/resources/user.resource';
import { ApiSuccessResponse } from 'src/decorators/api-response.decorator';

@ApiExtraModels(CustomApiResponseDto)
@ApiTags('Frontoffice')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Post('login')
  login(@Body() payload: LoginDto) {
    return this.authService.login(payload);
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
