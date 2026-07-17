import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthRepository } from './repositories/auth.repository';
import { JwtStrategy } from './strategies/jwt.strategy';
import { RegisterUserController } from './usecases/register-user/register-user.controller';
import { RegisterUserCommandHandler } from './usecases/register-user/register-user.commandhandler';
import { RegisterPartnerController } from './usecases/register-partner/register-partner.controller';
import { RegisterPartnerCommandHandler } from './usecases/register-partner/register-partner.commandhandler';
import { LoginController } from './usecases/login/login.controller';
import { LoginCommandHandler } from './usecases/login/login.commandhandler';

const CommandHandlers = [RegisterUserCommandHandler, RegisterPartnerCommandHandler, LoginCommandHandler];

@Module({
  imports: [
    CqrsModule,
    ConfigModule,
    PassportModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (config: ConfigService) => ({
        secret: config.getOrThrow<string>('JWT_ACCESS_SECRET'),
        signOptions: {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          expiresIn: (config.get<string>('JWT_ACCESS_EXPIRES_IN') ?? '15m') as any,
        },
      }),
    }),
  ],
  controllers: [RegisterUserController, RegisterPartnerController, LoginController],
  providers: [...CommandHandlers, AuthRepository, JwtStrategy],
  exports: [JwtModule],
})
export class AuthModule {}
