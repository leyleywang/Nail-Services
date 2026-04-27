import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

@Entity()
export class Booking {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @Column()
  nailArtistId: string;

  @Column({ nullable: true })
  nailStyleId: string;

  @Column({ nullable: true })
  nailStyleName: string;

  @Column('int')
  duration: number;

  @Column()
  appointmentDate: string;

  @Column()
  appointmentTime: string;

  @Column()
  address: string;

  @Column({ nullable: true })
  addressDetail: string;

  @Column({ nullable: true })
  referenceImage: string;

  @Column('simple-array', { nullable: true })
  selectedAccessories: string[];

  @Column({ nullable: true })
  colorHex: string;

  @Column({ nullable: true })
  colorName: string;

  @Column('decimal')
  totalPrice: number;

  @Column({ default: 'pending' })
  status: BookingStatus;

  @Column({ nullable: true })
  notes: string;

  @Column({ default: false })
  canModify: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
