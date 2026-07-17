"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetUserDashboardQueryHandler = void 0;
const cqrs_1 = require("@nestjs/cqrs");
const users_repository_1 = require("../../repositories/users.repository");
const get_user_dashboard_query_1 = require("./get-user-dashboard.query");
let GetUserDashboardQueryHandler = class GetUserDashboardQueryHandler {
    usersRepository;
    constructor(usersRepository) {
        this.usersRepository = usersRepository;
    }
    execute({ userId }) {
        return this.usersRepository.getDashboard(userId);
    }
};
exports.GetUserDashboardQueryHandler = GetUserDashboardQueryHandler;
exports.GetUserDashboardQueryHandler = GetUserDashboardQueryHandler = __decorate([
    (0, cqrs_1.QueryHandler)(get_user_dashboard_query_1.GetUserDashboardQuery),
    __metadata("design:paramtypes", [users_repository_1.UsersRepository])
], GetUserDashboardQueryHandler);
//# sourceMappingURL=get-user-dashboard.queryhandler.js.map