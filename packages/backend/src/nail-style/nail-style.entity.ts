import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export type StyleCategory = 'niche' | 'ancient' | 'minimal';

@Entity()
export class NailStyle {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  imageUrl: string;

  @Column()
  category: StyleCategory;

  @Column('decimal')
  price: number;

  @Column('int')
  duration: number;

  @Column({ nullable: true })
  description: string;

  @Column('simple-array', { nullable: true })
  tags: string[];

  @Column('boolean', { default: false })
  isPopular: boolean;

  @Column('boolean', { default: false })
  isNew: boolean;
}
