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
exports.CreateDealCommandHandler = void 0;
const cqrs_1 = require("@nestjs/cqrs");
const deals_repository_1 = require("../../repositories/deals.repository");
const create_deal_command_1 = require("./create-deal.command");
const create_deal_exception_1 = require("./create-deal.exception");
let CreateDealCommandHandler = class CreateDealCommandHandler {
    dealsRepository;
    constructor(dealsRepository) {
        this.dealsRepository = dealsRepository;
    }
    async execute({ title, description, contactPhone, address, imageUrl, category, quantity, price, originalPrice, expiresAt, ownerId }) {
        const restaurant = await this.dealsRepository.findRestaurantByOwnerId(ownerId);
        if (!restaurant)
            throw new create_deal_exception_1.RestaurantNotFoundException();
        return this.dealsRepository.create({
            title,
            description,
            contactPhone,
            address,
            imageUrl,
            category,
            quantity,
            price,
            originalPrice,
            expiresAt: new Date(expiresAt),
            restaurantId: restaurant.id,
        });
    }
};
exports.CreateDealCommandHandler = CreateDealCommandHandler;
exports.CreateDealCommandHandler = CreateDealCommandHandler = __decorate([
    (0, cqrs_1.CommandHandler)(create_deal_command_1.CreateDealCommand),
    __metadata("design:paramtypes", [deals_repository_1.DealsRepository])
], CreateDealCommandHandler);
//# sourceMappingURL=create-deal.commandhandler.js.map