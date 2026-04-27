import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NailStyle } from './nail-style.entity';
import { NailColor } from './nail-color.entity';
import { NailAccessory } from './nail-accessory.entity';
import { NailStyleService } from './nail-style.service';
import { NailStyleController } from './nail-style.controller';

@Module({
  imports: [TypeOrmModule.forFeature([NailStyle, NailColor, NailAccessory])],
  controllers: [NailStyleController],
  providers: [NailStyleService],
})
export class NailStyleModule {}
