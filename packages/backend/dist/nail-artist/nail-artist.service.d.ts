import { Repository } from 'typeorm';
import { NailArtist, NailStyleType } from './nail-artist.entity';
import { Portfolio } from './portfolio.entity';
import { Review } from './review.entity';
export declare class NailArtistService {
    private nailArtistRepository;
    private portfolioRepository;
    private reviewRepository;
    constructor(nailArtistRepository: Repository<NailArtist>, portfolioRepository: Repository<Portfolio>, reviewRepository: Repository<Review>);
    findAll(style?: NailStyleType, maxDistance?: number): Promise<NailArtist[]>;
    findOne(id: string): Promise<NailArtist>;
    getPortfolios(artistId: string): Promise<Portfolio[]>;
    getReviews(artistId: string): Promise<Review[]>;
    createMockData(): Promise<NailArtist[]>;
    private createMockPortfolios;
    private createMockReviews;
}
