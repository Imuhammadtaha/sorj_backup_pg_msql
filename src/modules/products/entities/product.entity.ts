import { Reviews } from 'src/modules/reviews/entities/review.entity';
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  description: string;

  @Column('text', { array: true })
  productImageURL: string[];

  @Column('decimal', { precision: 10, scale: 2, nullable: false })
  discountedPrice: number;

  @Column('decimal', { precision: 10, scale: 2 })
  originalPrice: number;

  @Column({
    type: 'enum',
    enum: [
      'basin',
      'commode',
      'urinal',
      'tap',
      'faucet',
      'sink',
      'shower',
      'accessory',
    ],
  })
  type: string;

  @Column('int')
  quantity: number;

  @Column()
  categoryId: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column('text', { array: true })
  materialOptions: string[];

  @Column('int', { default: 0 })
  soldCount: number;

  @Column('text', { array: true })
  colorOptions: string[];

  @Column('decimal')
  weight: number;

  @OneToMany(() => Reviews, (review) => review.product)
  reviews: Reviews[];
}
