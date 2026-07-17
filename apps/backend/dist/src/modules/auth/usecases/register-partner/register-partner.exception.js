"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PartnerPhoneAlreadyRegisteredException = void 0;
const common_1 = require("@nestjs/common");
class PartnerPhoneAlreadyRegisteredException extends common_1.ConflictException {
    constructor() {
        super('Phone number already registered');
    }
}
exports.PartnerPhoneAlreadyRegisteredException = PartnerPhoneAlreadyRegisteredException;
//# sourceMappingURL=register-partner.exception.js.map