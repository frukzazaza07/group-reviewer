import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsEmail, IsNotEmpty, IsString, MinLength } from "class-validator";

export class UserDto {
    @IsNotEmpty()
    @IsString()
    @ApiProperty()
    username: string;

    @IsNotEmpty()
    @IsEmail()
    @ApiProperty()
    email: string;

    @IsNotEmpty()
    @MinLength(8)
    @ApiProperty()
    password: string;

    @IsBoolean()
    @ApiProperty()
    isActive: boolean;

    @IsNotEmpty()
    @IsString()
    @ApiProperty()
    firstname: string;

    @IsNotEmpty()
    @IsString()
    @ApiProperty()
    lastname: string;

}
