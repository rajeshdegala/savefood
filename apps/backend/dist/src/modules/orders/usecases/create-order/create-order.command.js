"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateOrderCommand = void 0;
class CreateOrderCommand {
    userId;
    dealId;
    quantity;
    constructor(userId, dealId, quantity) {
        this.userId = userId;
        this.dealId = dealId;
        this.quantity = quantity;
    }
}
exports.CreateOrderCommand = CreateOrderCommand;
//# sourceMappingURL=create-order.command.js.map