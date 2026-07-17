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
exports.GetAdminPaymentsController = void 0;
const common_1 = require("@nestjs/common");
const cqrs_1 = require("@nestjs/cqrs");
const jwt_guard_1 = require("../../../../common/guards/jwt.guard");
const roles_guard_1 = require("../../../../common/guards/roles.guard");
const roles_decorator_1 = require("../../../../common/decorators/roles.decorator");
const get_admin_payments_query_1 = require("./get-admin-payments.query");
let GetAdminPaymentsController = class GetAdminPaymentsController {
    queryBus;
    constructor(queryBus) {
        this.queryBus = queryBus;
    }
    getPayments() {
        return this.queryBus.execute(new get_admin_payments_query_1.GetAdminPaymentsQuery());
    }
};
exports.GetAdminPaymentsController = GetAdminPaymentsController;
__decorate([
    (0, common_1.Get)('payments'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], GetAdminPaymentsController.prototype, "getPayments", null);
exports.GetAdminPaymentsController = GetAdminPaymentsController = __decorate([
    (0, common_1.Controller)('admin'),
    (0, common_1.UseGuards)(jwt_guard_1.JwtGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('ADMIN'),
    __metadata("design:paramtypes", [cqrs_1.QueryBus])
], GetAdminPaymentsController);
//# sourceMappingURL=get-admin-payments.controller.js.map