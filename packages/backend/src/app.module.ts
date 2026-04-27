import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { NailArtistModule } from './nail-artist/nail-artist.module';
import { NailStyleModule } from './nail-style/nail-style.module';
import { BookingModule } from './booking/booking.module';
import { UserModule } from './user/user.module';
import { AfterSalesModule } from './after-sales/after-sales.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'nail-services.db',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true,
    }),
    NailArtistModule,
    NailStyleModule,
    BookingModule,
    UserModule,
    AfterSalesModule,
  ],
})
export class AppModule {}
