import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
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

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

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

  @Column()
  material: string;

  @Column()
  color: string;

  @Column('decimal')
  weight: number;
}
