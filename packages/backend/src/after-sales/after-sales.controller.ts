import { Controller, Get, Post, Put, Param, Body, Query } from '@nestjs/common';
import { AfterSalesService } from './after-sales.service';
import { CreateAfterSalesDto } from './dto/create-after-sales.dto';
import { AfterSalesStatus } from './after-sales.entity';

@Controller('after-sales')
export class AfterSalesController {
  constructor(private readonly afterSalesService: AfterSalesService) {}

  @Post()
  create(
    @Body() dto: CreateAfterSalesDto,
    @Query('userId') userId: string = 'user-001',
  ) {
    return this.afterSalesService.create(dto, userId);
  }

  @Get()
  findByUser(@Query('userId') userId: string = 'user-001') {
    return this.afterSalesService.findByUser(userId);
  }

  @Get('guarantee-info')
  getGuaranteeInfo() {
    return this.afterSalesService.getGuaranteeInfo();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.afterSalesService.findOne(id);
  }

  @Put(':id/status')
  updateStatus(@Param('id') id: string, @Body('status') status: AfterSalesStatus) {
    return this.afterSalesService.updateStatus(id, status);
  }

  @Put(':id/schedule')
  scheduleRepair(
    @Param('id') id: string,
    @Body('appointmentDate') appointmentDate: string,
    @Body('appointmentTime') appointmentTime: string,
  ) {
    return this.afterSalesService.scheduleRepair(id, appointmentDate, appointmentTime);
  }
}
