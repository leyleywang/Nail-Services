import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { NailArtist } from './nail-artist.entity';

@Entity()
export class Review {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('int')
  rating: number;

  @Column({ nullable: true })
  comment: string;

  @Column()
  userName: string;

  @Column({ nullable: true })
  userAvatar: string;

  @Column({ nullable: true })
  nailStyle: string;

  @CreateDateColumn()
  createdAt: Date;

  @ManyToOne(() => NailArtist, (nailArtist) => nailArtist.reviews)
  nailArtist: NailArtist;

  @Column()
  nailArtistId: string;
}
