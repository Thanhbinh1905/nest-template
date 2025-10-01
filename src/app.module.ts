import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ENV_VARS } from './common/constants/env.constant';
import { User } from './entities/user.entity';
import { UserController } from './modules/user/user.controller';
import { UserService } from './modules/user/user.service';
import { AuthService } from './modules/auth/auth.service';
import { AuthModule } from './modules/auth/auth.module';
import { UserModule } from './modules/user/user.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>(ENV_VARS.DB_HOST),
        port: configService.get<number>(ENV_VARS.DB_POST),
        username: configService.get<string>(ENV_VARS.DB_USER),
        password: configService.get<string>(ENV_VARS.DB_PASS),
        database: configService.get<string>(ENV_VARS.DB_NAME),
        autoLoadEntities: true,
        synchronize: true,
      })
    }),
    AuthModule,
    UserModule
  ],
})
export class AppModule {}
