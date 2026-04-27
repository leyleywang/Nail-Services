import { AfterSalesType } from '../after-sales.entity';
export declare class CreateAfterSalesDto {
    bookingId: string;
    nailArtistId: string;
    type: AfterSalesType;
    description?: string;
    images?: string[];
}
