"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateDealCommand = void 0;
class CreateDealCommand {
    title;
    quantity;
    price;
    expiresAt;
    ownerId;
    description;
    contactPhone;
    address;
    imageUrl;
    category;
    originalPrice;
    constructor(title, quantity, price, expiresAt, ownerId, description, contactPhone, address, imageUrl, category, originalPrice) {
        this.title = title;
        this.quantity = quantity;
        this.price = price;
        this.expiresAt = expiresAt;
        this.ownerId = ownerId;
        this.description = description;
        this.contactPhone = contactPhone;
        this.address = address;
        this.imageUrl = imageUrl;
        this.category = category;
        this.originalPrice = originalPrice;
    }
}
exports.CreateDealCommand = CreateDealCommand;
//# sourceMappingURL=create-deal.command.js.map