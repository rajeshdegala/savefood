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
exports.CreateOrderCommandHandler = void 0;
const cqrs_1 = require("@nestjs/cqrs");
const orders_repository_1 = require("../../repositories/orders.repository");
const create_order_command_1 = require("./create-order.command");
const create_order_exception_1 = require("./create-order.exception");
const order_created_event_1 = require("../order-created/order-created.event");
let CreateOrderCommandHandler = class CreateOrderCommandHandler {
    ordersRepository;
    eventBus;
    constructor(ordersRepository, eventBus) {
        this.ordersRepository = ordersRepository;
        this.eventBus = eventBus;
    }
    async execute({ userId, dealId, quantity }) {
        const deal = await this.ordersRepository.findDealById(dealId);
        if (!deal)
            throw new create_order_exception_1.DealNotAvailableException('Deal not found');
        if (deal.status !== 'ACTIVE')
            throw new create_order_exception_1.DealNotAvailableException('Deal not active');
        if (deal.quantity < quantity)
            throw new create_order_exception_1.DealNotAvailableException('Insufficient quantity');
        const order = await this.ordersRepository.createOrder({
            userId,
            dealId: deal.id,
            quantity,
            amount: deal.price * quantity,
        });
        this.eventBus.publish(new order_created_event_1.OrderCreatedEvent(order.id, userId, deal.id, quantity));
        return order;
    }
};
exports.CreateOrderCommandHandler = CreateOrderCommandHandler;
exports.CreateOrderCommandHandler = CreateOrderCommandHandler = __decorate([
    (0, cqrs_1.CommandHandler)(create_order_command_1.CreateOrderCommand),
    __metadata("design:paramtypes", [orders_repository_1.OrdersRepository,
        cqrs_1.EventBus])
], CreateOrderCommandHandler);
//# sourceMappingURL=create-order.commandhandler.js.map