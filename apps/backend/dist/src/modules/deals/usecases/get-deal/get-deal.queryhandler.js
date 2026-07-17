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
exports.GetDealQueryHandler = void 0;
const cqrs_1 = require("@nestjs/cqrs");
const deals_repository_1 = require("../../repositories/deals.repository");
const get_deal_query_1 = require("./get-deal.query");
const get_deal_exception_1 = require("./get-deal.exception");
let GetDealQueryHandler = class GetDealQueryHandler {
    dealsRepository;
    constructor(dealsRepository) {
        this.dealsRepository = dealsRepository;
    }
    async execute({ dealId }) {
        const deal = await this.dealsRepository.findById(dealId);
        if (!deal)
            throw new get_deal_exception_1.DealNotFoundException();
        return deal;
    }
};
exports.GetDealQueryHandler = GetDealQueryHandler;
exports.GetDealQueryHandler = GetDealQueryHandler = __decorate([
    (0, cqrs_1.QueryHandler)(get_deal_query_1.GetDealQuery),
    __metadata("design:paramtypes", [deals_repository_1.DealsRepository])
], GetDealQueryHandler);
//# sourceMappingURL=get-deal.queryhandler.js.map