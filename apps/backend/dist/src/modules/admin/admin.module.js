"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminModule = void 0;
const common_1 = require("@nestjs/common");
const cqrs_1 = require("@nestjs/cqrs");
const admin_repository_1 = require("./repositories/admin.repository");
const get_admin_stats_controller_1 = require("./usecases/get-admin-stats/get-admin-stats.controller");
const get_admin_stats_queryhandler_1 = require("./usecases/get-admin-stats/get-admin-stats.queryhandler");
const get_admin_users_controller_1 = require("./usecases/get-admin-users/get-admin-users.controller");
const get_admin_users_queryhandler_1 = require("./usecases/get-admin-users/get-admin-users.queryhandler");
const get_admin_partners_controller_1 = require("./usecases/get-admin-partners/get-admin-partners.controller");
const get_admin_partners_queryhandler_1 = require("./usecases/get-admin-partners/get-admin-partners.queryhandler");
const get_admin_deals_controller_1 = require("./usecases/get-admin-deals/get-admin-deals.controller");
const get_admin_deals_queryhandler_1 = require("./usecases/get-admin-deals/get-admin-deals.queryhandler");
const get_admin_orders_controller_1 = require("./usecases/get-admin-orders/get-admin-orders.controller");
const get_admin_orders_queryhandler_1 = require("./usecases/get-admin-orders/get-admin-orders.queryhandler");
const get_admin_payments_controller_1 = require("./usecases/get-admin-payments/get-admin-payments.controller");
const get_admin_payments_queryhandler_1 = require("./usecases/get-admin-payments/get-admin-payments.queryhandler");
const update_deal_status_controller_1 = require("./usecases/update-deal-status/update-deal-status.controller");
const update_deal_status_commandhandler_1 = require("./usecases/update-deal-status/update-deal-status.commandhandler");
const QueryHandlers = [
    get_admin_stats_queryhandler_1.GetAdminStatsQueryHandler,
    get_admin_users_queryhandler_1.GetAdminUsersQueryHandler,
    get_admin_partners_queryhandler_1.GetAdminPartnersQueryHandler,
    get_admin_deals_queryhandler_1.GetAdminDealsQueryHandler,
    get_admin_orders_queryhandler_1.GetAdminOrdersQueryHandler,
    get_admin_payments_queryhandler_1.GetAdminPaymentsQueryHandler,
];
const CommandHandlers = [update_deal_status_commandhandler_1.UpdateDealStatusCommandHandler];
let AdminModule = class AdminModule {
};
exports.AdminModule = AdminModule;
exports.AdminModule = AdminModule = __decorate([
    (0, common_1.Module)({
        imports: [cqrs_1.CqrsModule],
        controllers: [
            get_admin_stats_controller_1.GetAdminStatsController,
            get_admin_users_controller_1.GetAdminUsersController,
            get_admin_partners_controller_1.GetAdminPartnersController,
            get_admin_deals_controller_1.GetAdminDealsController,
            get_admin_orders_controller_1.GetAdminOrdersController,
            get_admin_payments_controller_1.GetAdminPaymentsController,
            update_deal_status_controller_1.UpdateDealStatusController,
        ],
        providers: [...QueryHandlers, ...CommandHandlers, admin_repository_1.AdminRepository],
    })
], AdminModule);
//# sourceMappingURL=admin.module.js.map