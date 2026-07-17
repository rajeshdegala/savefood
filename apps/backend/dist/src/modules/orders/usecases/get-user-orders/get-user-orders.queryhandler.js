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
exports.GetUserOrdersQueryHandler = void 0;
const cqrs_1 = require("@nestjs/cqrs");
const orders_repository_1 = require("../../repositories/orders.repository");
const get_user_orders_query_1 = require("./get-user-orders.query");
let GetUserOrdersQueryHandler = class GetUserOrdersQueryHandler {
    ordersRepository;
    constructor(ordersRepository) {
        this.ordersRepository = ordersRepository;
    }
    execute({ userId }) {
        return this.ordersRepository.findByUserId(userId);
    }
};
exports.GetUserOrdersQueryHandler = GetUserOrdersQueryHandler;
exports.GetUserOrdersQueryHandler = GetUserOrdersQueryHandler = __decorate([
    (0, cqrs_1.QueryHandler)(get_user_orders_query_1.GetUserOrdersQuery),
    __metadata("design:paramtypes", [orders_repository_1.OrdersRepository])
], GetUserOrdersQueryHandler);
//# sourceMappingURL=get-user-orders.queryhandler.js.map