import { Portfolio } from './portfolio.entity';
import { Review } from './review.entity';
export type NailStyleType = 'niche' | 'ancient' | 'minimal';
export declare class NailArtist {
    id: string;
    name: string;
    avatar: string;
    specialties: NailStyleType[];
    experience: number;
    rating: number;
    reviewCount: number;
    price: number;
    distance: number;
    status: 'available' | 'busy' | 'offline';
    description: string;
    availableTimeSlots: string[];
    portfolios: Portfolio[];
    reviews: Review[];
}
