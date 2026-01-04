import { Prisma } from "src/generated/prisma/client";
import { MasterResource } from "./master.resource";
import { CustomApiResponseDto } from "src/dtos/api-response.dto";
import { ApiProperty } from "@nestjs/swagger";

export class UserResource extends MasterResource {
    @ApiProperty()
    id: string;

    @ApiProperty()
    username: string;

    @ApiProperty()
    email: string;

    @ApiProperty()
    password: string;

    @ApiProperty()
    firstname: string;

    @ApiProperty()
    lastname: string;

    @ApiProperty()
    createdAt: Date;

    @ApiProperty()
    updatedAt?: Date;

    @ApiProperty()
    isActive: boolean;

    @ApiProperty()
    role: string;

    constructor(data?: Prisma.UserModel) {
        super()
        if (data) {
            Object.assign(this, data)
        }
    }
}

export class UserResponseDto extends CustomApiResponseDto<UserResource> {
    @ApiProperty({ type: () => UserResource })
    declare data: UserResource
}
export class UsersResponseDto extends CustomApiResponseDto<UserResource[]> {
    @ApiProperty({ type: () => UserResource, isArray: true })
    declare data: UserResource[]
}
