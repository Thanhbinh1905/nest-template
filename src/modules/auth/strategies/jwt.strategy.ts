import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { Request } from 'express';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Injectable } from '@nestjs/common';
import { UserService } from 'src/modules/user/user.service';
import { ENV_VARS } from 'src/common/constants/env.constant';

interface TokenPayload {
    userId: string;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    configService: ConfigService,
    private readonly userService: UserService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        (request: Request) => {
            return request.cookies?.Authentication
        },
      ]),
      secretOrKey: configService.getOrThrow(ENV_VARS.JWT_SECRET),
    });
  }

  async validate(payload: TokenPayload) {
    return this.userService.FindByID(payload.userId);
  }
}