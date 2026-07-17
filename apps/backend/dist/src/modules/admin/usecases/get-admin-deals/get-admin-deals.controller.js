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
exports.GetAdminDealsController = void 0;
const common_1 = require("@nestjs/common");
const cqrs_1 = require("@nestjs/cqrs");
const client_1 = require("@prisma/client");
const jwt_guard_1 = require("../../../../common/guards/jwt.guard");
const roles_guard_1 = require("../../../../common/guards/roles.guard");
const roles_decorator_1 = require("../../../../common/decorators/roles.decorator");
const get_admin_deals_query_1 = require("./get-admin-deals.query");
let GetAdminDealsController = class GetAdminDealsController {
    queryBus;
    constructor(queryBus) {
        this.queryBus = queryBus;
    }
    getDeals(status) {
        return this.queryBus.execute(new get_admin_deals_query_1.GetAdminDealsQuery(status));
    }
};
exports.GetAdminDealsController = GetAdminDealsController;
__decorate([
    (0, common_1.Get)('deals'),
    __param(0, (0, common_1.Query)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], GetAdminDealsController.prototype, "getDeals", null);
exports.GetAdminDealsController = GetAdminDealsController = __decorate([
    (0, common_1.Controller)('admin'),
    (0, common_1.UseGuards)(jwt_guard_1.JwtGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('ADMIN'),
    __metadata("design:paramtypes", [cqrs_1.QueryBus])
], GetAdminDealsController);
//# sourceMappingURL=get-admin-deals.controller.js.map