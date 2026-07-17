"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DealNotFoundException = void 0;
const common_1 = require("@nestjs/common");
class DealNotFoundException extends common_1.NotFoundException {
    constructor() {
        super('Deal not found');
    }
}
exports.DealNotFoundException = DealNotFoundException;
//# sourceMappingURL=get-deal.exception.js.map