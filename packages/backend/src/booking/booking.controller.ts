import { Controller, Get, Post, Put, Param, Body, Query } from '@nestjs/common';
import { BookingService } from './booking.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { BookingStatus } from './booking.entity';

@Controller('bookings')
export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  @Post()
  create(
    @Body() dto: CreateBookingDto,
    @Query('userId') userId: string = 'user-001',
  ) {
    return this.bookingService.create(dto, userId);
  }

  @Get()
  findByUser(@Query('userId') userId: string = 'user-001') {
    return this.bookingService.findByUser(userId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.bookingService.findOne(id);
  }

  @Put(':id/status')
  updateStatus(@Param('id') id: string, @Body('status') status: BookingStatus) {
    return this.bookingService.updateStatus(id, status);
  }

  @Put(':id/modify')
  modifyTime(
    @Param('id') id: string,
    @Body('appointmentDate') appointmentDate: string,
    @Body('appointmentTime') appointmentTime: string,
  ) {
    return this.bookingService.modifyTime(id, appointmentDate, appointmentTime);
  }

  @Put(':id/cancel')
  cancel(@Param('id') id: string) {
    return this.bookingService.cancel(id);
  }
}
