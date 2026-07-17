"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthModule = void 0;
const common_1 = require("@nestjs/common");
const cqrs_1 = require("@nestjs/cqrs");
const jwt_1 = require("@nestjs/jwt");
const passport_1 = require("@nestjs/passport");
const config_1 = require("@nestjs/config");
const auth_repository_1 = require("./repositories/auth.repository");
const jwt_strategy_1 = require("./strategies/jwt.strategy");
const register_user_controller_1 = require("./usecases/register-user/register-user.controller");
const register_user_commandhandler_1 = require("./usecases/register-user/register-user.commandhandler");
const register_partner_controller_1 = require("./usecases/register-partner/register-partner.controller");
const register_partner_commandhandler_1 = require("./usecases/register-partner/register-partner.commandhandler");
const login_controller_1 = require("./usecases/login/login.controller");
const login_commandhandler_1 = require("./usecases/login/login.commandhandler");
const CommandHandlers = [register_user_commandhandler_1.RegisterUserCommandHandler, register_partner_commandhandler_1.RegisterPartnerCommandHandler, login_commandhandler_1.LoginCommandHandler];
let AuthModule = class AuthModule {
};
exports.AuthModule = AuthModule;
exports.AuthModule = AuthModule = __decorate([
    (0, common_1.Module)({
        imports: [
            cqrs_1.CqrsModule,
            config_1.ConfigModule,
            passport_1.PassportModule,
            jwt_1.JwtModule.registerAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: async (config) => ({
                    secret: config.getOrThrow('JWT_ACCESS_SECRET'),
                    signOptions: {
                        expiresIn: (config.get('JWT_ACCESS_EXPIRES_IN') ?? '15m'),
                    },
                }),
            }),
        ],
        controllers: [register_user_controller_1.RegisterUserController, register_partner_controller_1.RegisterPartnerController, login_controller_1.LoginController],
        providers: [...CommandHandlers, auth_repository_1.AuthRepository, jwt_strategy_1.JwtStrategy],
        exports: [jwt_1.JwtModule],
    })
], AuthModule);
//# sourceMappingURL=auth.module.js.map