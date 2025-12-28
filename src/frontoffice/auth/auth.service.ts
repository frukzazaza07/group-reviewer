import { Injectable } from '@nestjs/common';
import { UserResource } from 'src/resources/user.resource';
import { LoginDto, RegisterDto } from './dto/auth.dto';
import { Prisma } from 'src/generated/prisma/client';
import { PrismaService } from 'src/database/prisma.service';
@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) { }
  login(payload: LoginDto) {
    return payload
  }

  findOne(userWhereUniqueInput: Prisma.UserWhereUniqueInput) {
    return this.prisma.user.findUnique({
      where: userWhereUniqueInput,
    });
  }

  register(data: Prisma.UserCreateInput) {
    return this.prisma.user.create({
      data,
    });
  }

  remove(id: number) {
    return `This action removes a #${id} auth`;
  }
}
