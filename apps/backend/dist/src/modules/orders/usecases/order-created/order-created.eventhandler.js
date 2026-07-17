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
exports.OrderCreatedEventHandler = void 0;
const cqrs_1 = require("@nestjs/cqrs");
const decrement_deal_quantity_command_1 = require("../../../deals/usecases/decrement-deal-quantity/decrement-deal-quantity.command");
const order_created_event_1 = require("./order-created.event");
let OrderCreatedEventHandler = class OrderCreatedEventHandler {
    commandBus;
    constructor(commandBus) {
        this.commandBus = commandBus;
    }
    handle({ dealId, quantity }) {
        return this.commandBus.execute(new decrement_deal_quantity_command_1.DecrementDealQuantityCommand(dealId, quantity));
    }
};
exports.OrderCreatedEventHandler = OrderCreatedEventHandler;
exports.OrderCreatedEventHandler = OrderCreatedEventHandler = __decorate([
    (0, cqrs_1.EventsHandler)(order_created_event_1.OrderCreatedEvent),
    __metadata("design:paramtypes", [cqrs_1.CommandBus])
], OrderCreatedEventHandler);
//# sourceMappingURL=order-created.eventhandler.js.map