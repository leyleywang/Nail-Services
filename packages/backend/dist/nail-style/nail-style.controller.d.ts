import { NailStyleService } from './nail-style.service';
import { NailStyle, StyleCategory } from './nail-style.entity';
export declare class NailStyleController {
    private readonly nailStyleService;
    constructor(nailStyleService: NailStyleService);
    findAll(category?: StyleCategory): Promise<NailStyle[]>;
    getPopularStyles(): Promise<NailStyle[]>;
    getNewStyles(): Promise<NailStyle[]>;
    getColors(): Promise<import("./nail-color.entity").NailColor[]>;
    getAccessories(): Promise<import("./nail-accessory.entity").NailAccessory[]>;
    findOne(id: string): Promise<NailStyle>;
    initMockData(): Promise<{
        message: string;
    }>;
}
