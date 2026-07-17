"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersNotFoundException = void 0;
const common_1 = require("@nestjs/common");
class OrdersNotFoundException extends common_1.NotFoundException {
    constructor() {
        super('No orders found');
    }
}
exports.OrdersNotFoundException = OrdersNotFoundException;
//# sourceMappingURL=get-user-orders.exception.js.map