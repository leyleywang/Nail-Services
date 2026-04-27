import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class NailAccessory {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  imageUrl: string;

  @Column('decimal')
  price: number;

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: true })
  category: string;
}
