import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

export type AfterSalesStatus = 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
export type AfterSalesType = 'peeling' | 'uneven_color' | 'broken' | 'other';

@Entity()
export class AfterSales {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @Column()
  bookingId: string;

  @Column()
  nailArtistId: string;

  @Column()
  type: AfterSalesType;

  @Column({ nullable: true })
  description: string;

  @Column('simple-array', { nullable: true })
  images: string[];

  @Column({ default: 'pending' })
  status: AfterSalesStatus;

  @Column({ nullable: true })
  appointmentDate: string;

  @Column({ nullable: true })
  appointmentTime: string;

  @Column({ nullable: true })
  notes: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
