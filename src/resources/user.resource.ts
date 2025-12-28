import { Prisma } from "src/generated/prisma/client";
import { MasterResource } from "./master.resource";

export class UserResource extends MasterResource {
    id: string;

    username: string;

    email: string;

    password: string;

    firstname: string;

    lastname: string;

    createdAt: Date;

    updatedAt?: Date;

    isActive: boolean;

    role: string;

    constructor(data?: Prisma.UserModel) {
        super()
        if (data) {
            Object.assign(this, data)
        }
    }


}