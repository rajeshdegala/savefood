"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersModule = void 0;
const common_1 = require("@nestjs/common");
const cqrs_1 = require("@nestjs/cqrs");
const orders_repository_1 = require("./repositories/orders.repository");
const create_order_controller_1 = require("./usecases/create-order/create-order.controller");
const create_order_commandhandler_1 = require("./usecases/create-order/create-order.commandhandler");
const get_user_orders_controller_1 = require("./usecases/get-user-orders/get-user-orders.controller");
const get_user_orders_queryhandler_1 = require("./usecases/get-user-orders/get-user-orders.queryhandler");
const order_created_eventhandler_1 = require("./usecases/order-created/order-created.eventhandler");
const CommandHandlers = [create_order_commandhandler_1.CreateOrderCommandHandler];
const QueryHandlers = [get_user_orders_queryhandler_1.GetUserOrdersQueryHandler];
const EventHandlers = [order_created_eventhandler_1.OrderCreatedEventHandler];
let OrdersModule = class OrdersModule {
};
exports.OrdersModule = OrdersModule;
exports.OrdersModule = OrdersModule = __decorate([
    (0, common_1.Module)({
        imports: [cqrs_1.CqrsModule],
        controllers: [create_order_controller_1.CreateOrderController, get_user_orders_controller_1.GetUserOrdersController],
        providers: [...CommandHandlers, ...QueryHandlers, ...EventHandlers, orders_repository_1.OrdersRepository],
    })
], OrdersModule);
//# sourceMappingURL=orders.module.js.map