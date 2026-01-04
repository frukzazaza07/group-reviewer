import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, MinLength, ValidateNested } from "class-validator";
import { i18nValidationMessage } from "nestjs-i18n";

export enum UserRole {
    ADMIN = "ADMIN",
    USER = "USER",
    GUEST = 'GUEST',
}

export class UserDto {
    @ApiProperty({ readOnly: true })
    id: string;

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

    @IsOptional()
    @IsBoolean()
    @ApiProperty({ readOnly: true })
    isActive: boolean;

    @IsNotEmpty()
    @IsString()
    @ApiProperty()
    firstname: string;

    @IsNotEmpty()
    @IsString()
    @ApiProperty()
    lastname: string;

    @IsOptional()
    @ApiProperty({
        readOnly: true,
        enum: UserRole,
        isArray: true,
        example: [UserRole.USER]
    })
    @IsEnum(UserRole, { each: true })
    role: UserRole[];
}
