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
exports.UpdateDealStatusController = void 0;
const common_1 = require("@nestjs/common");
const cqrs_1 = require("@nestjs/cqrs");
const jwt_guard_1 = require("../../../../common/guards/jwt.guard");
const roles_guard_1 = require("../../../../common/guards/roles.guard");
const roles_decorator_1 = require("../../../../common/decorators/roles.decorator");
const update_deal_status_command_1 = require("./update-deal-status.command");
const update_deal_status_request_1 = require("./update-deal-status.request");
let UpdateDealStatusController = class UpdateDealStatusController {
    commandBus;
    constructor(commandBus) {
        this.commandBus = commandBus;
    }
    updateStatus(id, req) {
        return this.commandBus.execute(new update_deal_status_command_1.UpdateDealStatusCommand(id, req.status));
    }
};
exports.UpdateDealStatusController = UpdateDealStatusController;
__decorate([
    (0, common_1.Patch)('deals/:id/status'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_deal_status_request_1.UpdateDealStatusRequest]),
    __metadata("design:returntype", Promise)
], UpdateDealStatusController.prototype, "updateStatus", null);
exports.UpdateDealStatusController = UpdateDealStatusController = __decorate([
    (0, common_1.Controller)('admin'),
    (0, common_1.UseGuards)(jwt_guard_1.JwtGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('ADMIN'),
    __metadata("design:paramtypes", [cqrs_1.CommandBus])
], UpdateDealStatusController);
//# sourceMappingURL=update-deal-status.controller.js.map