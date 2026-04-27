import { BookingService } from './booking.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { BookingStatus } from './booking.entity';
export declare class BookingController {
    private readonly bookingService;
    constructor(bookingService: BookingService);
    create(dto: CreateBookingDto, userId?: string): Promise<import("./booking.entity").Booking>;
    findByUser(userId?: string): Promise<import("./booking.entity").Booking[]>;
    findOne(id: string): Promise<import("./booking.entity").Booking>;
    updateStatus(id: string, status: BookingStatus): Promise<import("./booking.entity").Booking>;
    modifyTime(id: string, appointmentDate: string, appointmentTime: string): Promise<import("./booking.entity").Booking>;
    cancel(id: string): Promise<import("./booking.entity").Booking>;
}
