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
exports.GetAdminPartnersQueryHandler = void 0;
const cqrs_1 = require("@nestjs/cqrs");
const admin_repository_1 = require("../../repositories/admin.repository");
const get_admin_partners_query_1 = require("./get-admin-partners.query");
let GetAdminPartnersQueryHandler = class GetAdminPartnersQueryHandler {
    adminRepository;
    constructor(adminRepository) {
        this.adminRepository = adminRepository;
    }
    execute({ search }) {
        return this.adminRepository.getPartners(search);
    }
};
exports.GetAdminPartnersQueryHandler = GetAdminPartnersQueryHandler;
exports.GetAdminPartnersQueryHandler = GetAdminPartnersQueryHandler = __decorate([
    (0, cqrs_1.QueryHandler)(get_admin_partners_query_1.GetAdminPartnersQuery),
    __metadata("design:paramtypes", [admin_repository_1.AdminRepository])
], GetAdminPartnersQueryHandler);
//# sourceMappingURL=get-admin-partners.queryhandler.js.map