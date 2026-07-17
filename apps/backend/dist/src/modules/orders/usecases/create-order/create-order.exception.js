"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DealNotAvailableException = void 0;
const common_1 = require("@nestjs/common");
class DealNotAvailableException extends common_1.BadRequestException {
    constructor(reason) {
        super(reason);
    }
}
exports.DealNotAvailableException = DealNotAvailableException;
//# sourceMappingURL=create-order.exception.js.map