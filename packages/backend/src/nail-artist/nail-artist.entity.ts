import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Portfolio } from './portfolio.entity';
import { Review } from './review.entity';

export type NailStyleType = 'niche' | 'ancient' | 'minimal';

@Entity()
export class NailArtist {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  avatar: string;

  @Column('simple-array')
  specialties: NailStyleType[];

  @Column('int')
  experience: number;

  @Column('int')
  rating: number;

  @Column('int')
  reviewCount: number;

  @Column('decimal')
  price: number;

  @Column('decimal')
  distance: number;

  @Column()
  status: 'available' | 'busy' | 'offline';

  @Column({ nullable: true })
  description: string;

  @Column('simple-array', { nullable: true })
  availableTimeSlots: string[];

  @OneToMany(() => Portfolio, (portfolio) => portfolio.nailArtist, { cascade: true })
  portfolios: Portfolio[];

  @OneToMany(() => Review, (review) => review.nailArtist, { cascade: true })
  reviews: Review[];
}
