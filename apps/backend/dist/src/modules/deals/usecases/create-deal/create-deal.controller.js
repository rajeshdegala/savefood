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
exports.CreateDealController = void 0;
const common_1 = require("@nestjs/common");
const cqrs_1 = require("@nestjs/cqrs");
const jwt_guard_1 = require("../../../../common/guards/jwt.guard");
const current_user_decorator_1 = require("../../../../common/decorators/current-user.decorator");
const create_deal_command_1 = require("./create-deal.command");
const create_deal_request_1 = require("./create-deal.request");
let CreateDealController = class CreateDealController {
    commandBus;
    constructor(commandBus) {
        this.commandBus = commandBus;
    }
    create(req, user) {
        return this.commandBus.execute(new create_deal_command_1.CreateDealCommand(req.title, req.quantity, req.price, req.expiresAt, user.userId, req.description, req.contactPhone, req.address, req.imageUrl, req.category, req.originalPrice));
    }
};
exports.CreateDealController = CreateDealController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_deal_request_1.CreateDealRequest, Object]),
    __metadata("design:returntype", Promise)
], CreateDealController.prototype, "create", null);
exports.CreateDealController = CreateDealController = __decorate([
    (0, common_1.Controller)('deals'),
    (0, common_1.UseGuards)(jwt_guard_1.JwtGuard),
    __metadata("design:paramtypes", [cqrs_1.CommandBus])
], CreateDealController);
//# sourceMappingURL=create-deal.controller.js.map