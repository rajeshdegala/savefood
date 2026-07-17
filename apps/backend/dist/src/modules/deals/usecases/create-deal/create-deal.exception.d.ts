import { BadRequestException, NotFoundException } from '@nestjs/common';
export declare class InvalidDealDataException extends BadRequestException {
    constructor(reason: string);
}
export declare class RestaurantNotFoundException extends NotFoundException {
    constructor();
}
