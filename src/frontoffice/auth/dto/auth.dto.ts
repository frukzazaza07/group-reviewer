import { OmitType, PickType } from "@nestjs/swagger";
import { UserDto } from "src/dtos/user.dto";

export class LoginDto extends PickType(UserDto, ['username', 'password'] as const) { }
export class RegisterDto extends UserDto { }
export class AuthResponseDto extends OmitType(UserDto, ['password', 'isActive'] as const) {
    constructor(data: AuthResponseDto & { accessToken: string, expired: number }) {
        super()
        Object.assign(this, data)
    }
}