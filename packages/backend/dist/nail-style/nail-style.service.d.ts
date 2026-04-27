import { Repository } from 'typeorm';
import { NailStyle, StyleCategory } from './nail-style.entity';
import { NailColor } from './nail-color.entity';
import { NailAccessory } from './nail-accessory.entity';
export declare class NailStyleService {
    private nailStyleRepository;
    private nailColorRepository;
    private nailAccessoryRepository;
    constructor(nailStyleRepository: Repository<NailStyle>, nailColorRepository: Repository<NailColor>, nailAccessoryRepository: Repository<NailAccessory>);
    findAll(category?: StyleCategory): Promise<NailStyle[]>;
    findOne(id: string): Promise<NailStyle>;
    getPopularStyles(): Promise<NailStyle[]>;
    getNewStyles(): Promise<NailStyle[]>;
    getColors(): Promise<NailColor[]>;
    getAccessories(): Promise<NailAccessory[]>;
    createMockData(): Promise<void>;
}
