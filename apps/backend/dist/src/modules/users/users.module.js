"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersModule = void 0;
const common_1 = require("@nestjs/common");
const cqrs_1 = require("@nestjs/cqrs");
const users_repository_1 = require("./repositories/users.repository");
const get_user_controller_1 = require("./usecases/get-user/get-user.controller");
const get_user_queryhandler_1 = require("./usecases/get-user/get-user.queryhandler");
const get_user_dashboard_controller_1 = require("./usecases/get-user-dashboard/get-user-dashboard.controller");
const get_user_dashboard_queryhandler_1 = require("./usecases/get-user-dashboard/get-user-dashboard.queryhandler");
const QueryHandlers = [get_user_queryhandler_1.GetUserQueryHandler, get_user_dashboard_queryhandler_1.GetUserDashboardQueryHandler];
let UsersModule = class UsersModule {
};
exports.UsersModule = UsersModule;
exports.UsersModule = UsersModule = __decorate([
    (0, common_1.Module)({
        imports: [cqrs_1.CqrsModule],
        controllers: [get_user_controller_1.GetUserController, get_user_dashboard_controller_1.GetUserDashboardController],
        providers: [...QueryHandlers, users_repository_1.UsersRepository],
    })
], UsersModule);
//# sourceMappingURL=users.module.js.map