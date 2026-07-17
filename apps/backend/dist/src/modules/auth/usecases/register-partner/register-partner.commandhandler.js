"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RegisterPartnerCommandHandler = void 0;
const cqrs_1 = require("@nestjs/cqrs");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = __importStar(require("bcrypt"));
const auth_repository_1 = require("../../repositories/auth.repository");
const register_partner_command_1 = require("./register-partner.command");
const register_partner_exception_1 = require("./register-partner.exception");
const SALT_ROUNDS = 10;
let RegisterPartnerCommandHandler = class RegisterPartnerCommandHandler {
    authRepository;
    jwt;
    constructor(authRepository, jwt) {
        this.authRepository = authRepository;
        this.jwt = jwt;
    }
    async execute({ name, phone, password, restaurantName }) {
        const existing = await this.authRepository.findByPhone(phone);
        if (existing)
            throw new register_partner_exception_1.PartnerPhoneAlreadyRegisteredException();
        const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
        const user = await this.authRepository.createPartner({ phone, passwordHash, restaurantName });
        return {
            accessToken: await this.jwt.signAsync({ sub: user.id, role: user.role }),
            user: {
                id: user.id,
                phone: user.phone,
                role: user.role,
                name: user.restaurant?.name ?? null,
                restaurantId: user.restaurant?.id ?? null,
            },
        };
    }
};
exports.RegisterPartnerCommandHandler = RegisterPartnerCommandHandler;
exports.RegisterPartnerCommandHandler = RegisterPartnerCommandHandler = __decorate([
    (0, cqrs_1.CommandHandler)(register_partner_command_1.RegisterPartnerCommand),
    __metadata("design:paramtypes", [auth_repository_1.AuthRepository,
        jwt_1.JwtService])
], RegisterPartnerCommandHandler);
//# sourceMappingURL=register-partner.commandhandler.js.map