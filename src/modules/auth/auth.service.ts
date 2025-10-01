import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { User } from 'src/entities/user.entity';
import { UserService } from '../user/user.service';
import { ENV_VARS } from 'src/common/constants/env.constant';
import { comparePassword } from 'src/common/utils/password.util';

@Injectable()
export class AuthService {
    constructor(
        private readonly userService: UserService,
        private readonly jwtService: JwtService,
        private readonly configService: ConfigService,

    ) {}

    async login(user: User) {
        const payload = { sub: user.id, email: user.email, role: user.role };

        const expiresIn = this.configService.getOrThrow<string>(ENV_VARS.JWT_ACCESS_EXPIRATION);

        return {
            access_token: this.jwtService.sign(payload, {
                secret: this.configService.get<string>(ENV_VARS.JWT_SECRET),
                expiresIn: expiresIn,
            })
        }
    }

    async verifyUser(email: string, password: string) {
        try {
            const user = await this.userService.FindByEmail(email);
            if (!user) throw new UnauthorizedException('User not found');

            const isPassValid = await comparePassword(password, user.password);
            if (!isPassValid) throw new UnauthorizedException('Invalid credentials');
            return user;
        } catch (error) {
            throw new UnauthorizedException('Credentials are not valid.')
        }
    }
} //T
