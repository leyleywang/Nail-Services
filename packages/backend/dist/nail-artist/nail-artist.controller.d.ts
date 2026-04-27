import { NailArtistService } from './nail-artist.service';
import { NailArtist, NailStyleType } from './nail-artist.entity';
export declare class NailArtistController {
    private readonly nailArtistService;
    constructor(nailArtistService: NailArtistService);
    findAll(style?: NailStyleType, maxDistance?: number): Promise<NailArtist[]>;
    findOne(id: string): Promise<NailArtist>;
    getPortfolios(id: string): Promise<import("./portfolio.entity").Portfolio[]>;
    getReviews(id: string): Promise<import("./review.entity").Review[]>;
    initMockData(): Promise<NailArtist[]>;
}
