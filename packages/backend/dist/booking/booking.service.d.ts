import { Repository } from 'typeorm';
import { Booking, BookingStatus } from './booking.entity';
import { CreateBookingDto } from './dto/create-booking.dto';
export declare class BookingService {
    private bookingRepository;
    constructor(bookingRepository: Repository<Booking>);
    create(dto: CreateBookingDto, userId: string): Promise<Booking>;
    findByUser(userId: string): Promise<Booking[]>;
    findOne(id: string): Promise<Booking>;
    updateStatus(id: string, status: BookingStatus): Promise<Booking>;
    modifyTime(id: string, newDate: string, newTime: string): Promise<Booking>;
    cancel(id: string): Promise<Booking>;
}
