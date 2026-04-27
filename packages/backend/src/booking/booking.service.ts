import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Booking, BookingStatus } from './booking.entity';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingService {
  constructor(
    @InjectRepository(Booking)
    private bookingRepository: Repository<Booking>,
  ) {}

  async create(dto: CreateBookingDto, userId: string): Promise<Booking> {
    const appointmentDateTime = new Date(`${dto.appointmentDate}T${dto.appointmentTime}`);
    const now = new Date();
    const hoursDiff = (appointmentDateTime.getTime() - now.getTime()) / (1000 * 60 * 60);

    const booking = this.bookingRepository.create({
      ...dto,
      userId,
      canModify: hoursDiff > 12,
    });

    return this.bookingRepository.save(booking);
  }

  async findByUser(userId: string): Promise<Booking[]> {
    return this.bookingRepository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Booking> {
    const booking = await this.bookingRepository.findOne({ where: { id } });
    if (!booking) {
      throw new NotFoundException('Booking not found');
    }
    return booking;
  }

  async updateStatus(id: string, status: BookingStatus): Promise<Booking> {
    const booking = await this.findOne(id);
    booking.status = status;
    return this.bookingRepository.save(booking);
  }

  async modifyTime(id: string, newDate: string, newTime: string): Promise<Booking> {
    const booking = await this.findOne(id);
    
    if (!booking.canModify) {
      throw new BadRequestException('Cannot modify booking within 12 hours of appointment');
    }

    const appointmentDateTime = new Date(`${newDate}T${newTime}`);
    const now = new Date();
    const hoursDiff = (appointmentDateTime.getTime() - now.getTime()) / (1000 * 60 * 60);

    booking.appointmentDate = newDate;
    booking.appointmentTime = newTime;
    booking.canModify = hoursDiff > 12;

    return this.bookingRepository.save(booking);
  }

  async cancel(id: string): Promise<Booking> {
    return this.updateStatus(id, 'cancelled');
  }
}
