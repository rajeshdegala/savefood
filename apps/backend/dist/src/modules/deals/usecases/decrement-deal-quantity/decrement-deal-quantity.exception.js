"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InsufficientDealQuantityException = void 0;
const common_1 = require("@nestjs/common");
class InsufficientDealQuantityException extends common_1.BadRequestException {
    constructor() {
        super('Insufficient deal quantity');
    }
}
exports.InsufficientDealQuantityException = InsufficientDealQuantityException;
//# sourceMappingURL=decrement-deal-quantity.exception.js.map