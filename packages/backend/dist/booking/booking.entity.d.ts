export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';
export declare class Booking {
    id: string;
    userId: string;
    nailArtistId: string;
    nailStyleId: string;
    nailStyleName: string;
    duration: number;
    appointmentDate: string;
    appointmentTime: string;
    address: string;
    addressDetail: string;
    referenceImage: string;
    selectedAccessories: string[];
    colorHex: string;
    colorName: string;
    totalPrice: number;
    status: BookingStatus;
    notes: string;
    canModify: boolean;
    createdAt: Date;
    updatedAt: Date;
}
