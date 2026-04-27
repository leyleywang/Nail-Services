import { NailArtist } from './nail-artist.entity';
export declare class Review {
    id: string;
    rating: number;
    comment: string;
    userName: string;
    userAvatar: string;
    nailStyle: string;
    createdAt: Date;
    nailArtist: NailArtist;
    nailArtistId: string;
}
