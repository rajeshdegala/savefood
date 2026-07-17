import { BadRequestException } from '@nestjs/common';
export declare class DealNotAvailableException extends BadRequestException {
    constructor(reason: string);
}
