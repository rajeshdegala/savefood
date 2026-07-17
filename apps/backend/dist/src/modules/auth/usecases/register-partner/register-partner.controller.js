"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RegisterPartnerController = void 0;
const common_1 = require("@nestjs/common");
const cqrs_1 = require("@nestjs/cqrs");
const register_partner_command_1 = require("./register-partner.command");
const register_partner_request_1 = require("./register-partner.request");
let RegisterPartnerController = class RegisterPartnerController {
    commandBus;
    constructor(commandBus) {
        this.commandBus = commandBus;
    }
    register(req) {
        return this.commandBus.execute(new register_partner_command_1.RegisterPartnerCommand(req.name, req.phone, req.password, req.restaurantName));
    }
};
exports.RegisterPartnerController = RegisterPartnerController;
__decorate([
    (0, common_1.Post)('register/partner'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [register_partner_request_1.RegisterPartnerRequest]),
    __metadata("design:returntype", Promise)
], RegisterPartnerController.prototype, "register", null);
exports.RegisterPartnerController = RegisterPartnerController = __decorate([
    (0, common_1.Controller)('auth'),
    __metadata("design:paramtypes", [cqrs_1.CommandBus])
], RegisterPartnerController);
//# sourceMappingURL=register-partner.controller.js.map