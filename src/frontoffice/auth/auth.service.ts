import { HttpStatus, Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthResponseDto, LoginDto } from './dto/auth.dto';
import { Prisma } from 'src/generated/prisma/client';
import { PrismaService } from 'src/database/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { hashPlaintext, plusDateTime, verifyHashtext } from 'src/helpers/index.helper';
import { UserRole } from 'src/dtos/user.dto';
import { ConfigService } from '@nestjs/config';
import { CustomException } from 'src/exceptions/custom.exception';
@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) { }
  async login(payload: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { username: payload.username, isActive: true },
      select: {
        id: true,
        email: true,
        password: true,
        role: true,
        username: true,
        firstname: true,
        lastname: true,
        isActive: true
      }
    });

    if (!user) {
      throw new CustomException('000401', HttpStatus.UNAUTHORIZED)
    }

    const isMatchPassword = verifyHashtext(user.password, payload.password)

    if (!isMatchPassword) {
      throw new CustomException('000401', HttpStatus.UNAUTHORIZED)
    }

    const jwtAccess = this.jwtService.sign(user)
    return new AuthResponseDto(
      {
        ...user,
        role: user.role as UserRole[],
        accessToken: jwtAccess,
        expired: plusDateTime({ seconds: this.configService.get<number>('JWT_EXPIRE_SEC') || 3600 })?.toUnixInteger()
      }
    )
  }

  findOne(userWhereUniqueInput: Prisma.UserWhereUniqueInput) {
    return this.prisma.user.findUnique({
      where: userWhereUniqueInput,
    });
  }

  async register(data: Prisma.UserCreateInput) {
    return this.prisma.user.create({
      data: {
        ...data,
        password: await hashPlaintext(data.password)
      },
      select: {
        id: true,
        email: true,
        role: true,
        username: true,
        firstname: true,
        lastname: true,
        isActive: true
      }
    });
  }

  remove(id: number) {
    return `This action removes a #${id} auth`;
  }
}
