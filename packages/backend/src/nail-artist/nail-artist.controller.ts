import { Controller, Get, Post, Param, Query } from '@nestjs/common';
import { NailArtistService } from './nail-artist.service';
import { NailArtist, NailStyleType } from './nail-artist.entity';

@Controller('nail-artists')
export class NailArtistController {
  constructor(private readonly nailArtistService: NailArtistService) {}

  @Get()
  findAll(
    @Query('style') style?: NailStyleType,
    @Query('maxDistance') maxDistance?: number,
  ): Promise<NailArtist[]> {
    return this.nailArtistService.findAll(style, maxDistance);
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<NailArtist> {
    return this.nailArtistService.findOne(id);
  }

  @Get(':id/portfolios')
  getPortfolios(@Param('id') id: string) {
    return this.nailArtistService.getPortfolios(id);
  }

  @Get(':id/reviews')
  getReviews(@Param('id') id: string) {
    return this.nailArtistService.getReviews(id);
  }

  @Post('init-mock')
  initMockData(): Promise<NailArtist[]> {
    return this.nailArtistService.createMockData();
  }
}
