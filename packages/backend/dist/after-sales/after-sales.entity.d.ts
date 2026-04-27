export type AfterSalesStatus = 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
export type AfterSalesType = 'peeling' | 'uneven_color' | 'broken' | 'other';
export declare class AfterSales {
    id: string;
    userId: string;
    bookingId: string;
    nailArtistId: string;
    type: AfterSalesType;
    description: string;
    images: string[];
    status: AfterSalesStatus;
    appointmentDate: string;
    appointmentTime: string;
    notes: string;
    createdAt: Date;
    updatedAt: Date;
}
