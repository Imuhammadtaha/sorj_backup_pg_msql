import {
  Entity,
  CreateDateColumn,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
} from 'typeorm';

import { Product } from '../../products/entities/product.entity';

@Entity('reviews')
export class Reviews {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ nullable: true })
  comment: string;

  @ManyToOne(() => Product, (product) => product.reviews, {
    onDelete: 'CASCADE',
  })
  product: Product;

  //   @ManyToOne(() => User, { eager: true, onDelete: 'CASCADE' })
  //   user: User;

  @Column()
  rating: number;

  @CreateDateColumn()
  createdAt: Date;

  @Column({ nullable: true })
  userId: string;
}
