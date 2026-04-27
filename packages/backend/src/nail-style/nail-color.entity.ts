import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class NailColor {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  hex: string;

  @Column({ nullable: true })
  category: string;

  @Column('boolean', { default: false })
  isPopular: boolean;
}
