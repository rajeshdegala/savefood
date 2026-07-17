"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RestaurantNotFoundException = exports.InvalidDealDataException = void 0;
const common_1 = require("@nestjs/common");
class InvalidDealDataException extends common_1.BadRequestException {
    constructor(reason) {
        super(reason);
    }
}
exports.InvalidDealDataException = InvalidDealDataException;
class RestaurantNotFoundException extends common_1.NotFoundException {
    constructor() {
        super('Restaurant not found for this partner');
    }
}
exports.RestaurantNotFoundException = RestaurantNotFoundException;
//# sourceMappingURL=create-deal.exception.js.map