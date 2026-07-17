"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderCreatedEvent = void 0;
class OrderCreatedEvent {
    orderId;
    userId;
    dealId;
    quantity;
    constructor(orderId, userId, dealId, quantity) {
        this.orderId = orderId;
        this.userId = userId;
        this.dealId = dealId;
        this.quantity = quantity;
    }
}
exports.OrderCreatedEvent = OrderCreatedEvent;
//# sourceMappingURL=order-created.event.js.map