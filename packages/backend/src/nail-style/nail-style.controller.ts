import { Controller, Get, Post, Param, Query } from '@nestjs/common';
import { NailStyleService } from './nail-style.service';
import { NailStyle, StyleCategory } from './nail-style.entity';

@Controller('nail-styles')
export class NailStyleController {
  constructor(private readonly nailStyleService: NailStyleService) {}

  @Get()
  findAll(@Query('category') category?: StyleCategory): Promise<NailStyle[]> {
    return this.nailStyleService.findAll(category);
  }

  @Get('popular')
  getPopularStyles(): Promise<NailStyle[]> {
    return this.nailStyleService.getPopularStyles();
  }

  @Get('new')
  getNewStyles(): Promise<NailStyle[]> {
    return this.nailStyleService.getNewStyles();
  }

  @Get('colors')
  getColors() {
    return this.nailStyleService.getColors();
  }

  @Get('accessories')
  getAccessories() {
    return this.nailStyleService.getAccessories();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<NailStyle> {
    return this.nailStyleService.findOne(id);
  }

  @Post('init-mock')
  async initMockData() {
    await this.nailStyleService.createMockData();
    return { message: 'Mock data created successfully' };
  }
}
