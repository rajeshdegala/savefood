"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DealsModule = void 0;
const common_1 = require("@nestjs/common");
const cqrs_1 = require("@nestjs/cqrs");
const deals_repository_1 = require("./repositories/deals.repository");
const create_deal_controller_1 = require("./usecases/create-deal/create-deal.controller");
const create_deal_commandhandler_1 = require("./usecases/create-deal/create-deal.commandhandler");
const get_active_deals_controller_1 = require("./usecases/get-active-deals/get-active-deals.controller");
const get_active_deals_queryhandler_1 = require("./usecases/get-active-deals/get-active-deals.queryhandler");
const get_deal_controller_1 = require("./usecases/get-deal/get-deal.controller");
const get_deal_queryhandler_1 = require("./usecases/get-deal/get-deal.queryhandler");
const get_partner_deals_controller_1 = require("./usecases/get-partner-deals/get-partner-deals.controller");
const get_partner_deals_queryhandler_1 = require("./usecases/get-partner-deals/get-partner-deals.queryhandler");
const decrement_deal_quantity_commandhandler_1 = require("./usecases/decrement-deal-quantity/decrement-deal-quantity.commandhandler");
const CommandHandlers = [create_deal_commandhandler_1.CreateDealCommandHandler, decrement_deal_quantity_commandhandler_1.DecrementDealQuantityCommandHandler];
const QueryHandlers = [get_deal_queryhandler_1.GetDealQueryHandler, get_partner_deals_queryhandler_1.GetPartnerDealsQueryHandler, get_active_deals_queryhandler_1.GetActiveDealsQueryHandler];
let DealsModule = class DealsModule {
};
exports.DealsModule = DealsModule;
exports.DealsModule = DealsModule = __decorate([
    (0, common_1.Module)({
        imports: [cqrs_1.CqrsModule],
        controllers: [create_deal_controller_1.CreateDealController, get_active_deals_controller_1.GetActiveDealsController, get_partner_deals_controller_1.GetPartnerDealsController, get_deal_controller_1.GetDealController],
        providers: [...CommandHandlers, ...QueryHandlers, deals_repository_1.DealsRepository],
    })
], DealsModule);
//# sourceMappingURL=deals.module.js.map