import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NailArtist } from './nail-artist.entity';
import { Portfolio } from './portfolio.entity';
import { Review } from './review.entity';
import { NailArtistService } from './nail-artist.service';
import { NailArtistController } from './nail-artist.controller';

@Module({
  imports: [TypeOrmModule.forFeature([NailArtist, Portfolio, Review])],
  controllers: [NailArtistController],
  providers: [NailArtistService],
})
export class NailArtistModule {}
