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
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateDealStatusCommandHandler = void 0;
const cqrs_1 = require("@nestjs/cqrs");
const admin_repository_1 = require("../../repositories/admin.repository");
const update_deal_status_command_1 = require("./update-deal-status.command");
let UpdateDealStatusCommandHandler = class UpdateDealStatusCommandHandler {
    adminRepository;
    constructor(adminRepository) {
        this.adminRepository = adminRepository;
    }
    execute({ dealId, status }) {
        return this.adminRepository.updateDealStatus(dealId, status);
    }
};
exports.UpdateDealStatusCommandHandler = UpdateDealStatusCommandHandler;
exports.UpdateDealStatusCommandHandler = UpdateDealStatusCommandHandler = __decorate([
    (0, cqrs_1.CommandHandler)(update_deal_status_command_1.UpdateDealStatusCommand),
    __metadata("design:paramtypes", [admin_repository_1.AdminRepository])
], UpdateDealStatusCommandHandler);
//# sourceMappingURL=update-deal-status.commandhandler.js.map