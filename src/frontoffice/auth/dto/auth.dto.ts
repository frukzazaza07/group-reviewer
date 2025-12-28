import { PickType } from "@nestjs/swagger";
import { UserDto } from "src/dtos/user.dto";

export class LoginDto extends PickType(UserDto, ['username', 'password'] as const) { }
export class RegisterDto extends UserDto { }
