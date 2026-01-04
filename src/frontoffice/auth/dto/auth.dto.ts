import { ApiProperty, OmitType, PickType } from '@nestjs/swagger';
import { UserDto } from 'src/dtos/user.dto';

export class LoginDto extends PickType(UserDto, [
  'username',
  'password',
] as const) {}
export class RegisterDto extends UserDto {}
export class AuthResponseDto extends OmitType(UserDto, [
  'password',
  'isActive',
] as const) {
  @ApiProperty()
  accessToken: string;
  @ApiProperty()
  refreshToken: string;
  @ApiProperty()
  expired: number;

  constructor(data: Partial<AuthResponseDto>) {
    super();
    Object.assign(this, data);
  }
}
