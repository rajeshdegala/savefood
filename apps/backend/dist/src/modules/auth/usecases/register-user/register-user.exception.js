"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhoneAlreadyRegisteredException = void 0;
const common_1 = require("@nestjs/common");
class PhoneAlreadyRegisteredException extends common_1.ConflictException {
    constructor() {
        super('Phone number already registered');
    }
}
exports.PhoneAlreadyRegisteredException = PhoneAlreadyRegisteredException;
//# sourceMappingURL=register-user.exception.js.map