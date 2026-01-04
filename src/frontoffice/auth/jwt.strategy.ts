import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config'; // นำเข้า ConfigService
import { UserResource } from 'src/resources/user.resource';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(private configService: ConfigService) { // 👈 Inject เข้ามาตรงนี้
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: configService.get<string>('JWT_SECRET'),
        });
    }

    async validate(payload: UserResource) {
        if (!payload.id) {
            throw new UnauthorizedException('000401')
        }
        return {
            id: payload.id,
            username: payload.username,
            roles: payload.role
        };
    }
}