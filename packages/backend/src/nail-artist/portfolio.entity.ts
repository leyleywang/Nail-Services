import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { NailArtist } from './nail-artist.entity';

@Entity()
export class Portfolio {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column()
  imageUrl: string;

  @Column({ nullable: true })
  description: string;

  @Column()
  styleType: string;

  @ManyToOne(() => NailArtist, (nailArtist) => nailArtist.portfolios)
  nailArtist: NailArtist;

  @Column()
  nailArtistId: string;
}
