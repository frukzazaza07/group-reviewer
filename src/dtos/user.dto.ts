import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsEmail, IsNotEmpty, IsString, MinLength } from "class-validator";
import { i18nValidationMessage } from "nestjs-i18n";
import { CustomApiResponseDto } from "./api-response.dto";
import { Prisma } from "src/generated/prisma/client";

export class UserDto {
    @IsNotEmpty()
    @IsString()
    @ApiProperty()
    username: string;

    @IsNotEmpty()
    @IsEmail({}, { message: i18nValidationMessage('validation.IS_EMAIL') })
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
