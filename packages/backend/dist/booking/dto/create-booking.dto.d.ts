export declare class CreateBookingDto {
    nailArtistId: string;
    nailStyleId?: string;
    nailStyleName?: string;
    duration: number;
    appointmentDate: string;
    appointmentTime: string;
    address: string;
    addressDetail?: string;
    referenceImage?: string;
    selectedAccessories?: string[];
    colorHex?: string;
    colorName?: string;
    totalPrice: number;
    notes?: string;
}
