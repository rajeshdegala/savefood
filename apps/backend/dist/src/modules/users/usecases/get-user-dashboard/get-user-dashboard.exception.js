"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardNotFoundException = void 0;
const common_1 = require("@nestjs/common");
class DashboardNotFoundException extends common_1.NotFoundException {
    constructor() {
        super('Dashboard not found');
    }
}
exports.DashboardNotFoundException = DashboardNotFoundException;
//# sourceMappingURL=get-user-dashboard.exception.js.map