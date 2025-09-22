import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Reviews } from './entities/review.entity';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
import { Product } from '../products/entities/product.entity';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Reviews)
    private readonly reviewRepo: Repository<Reviews>,
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,
  ) {}

  async create(dto: CreateReviewDto): Promise<Reviews> {
    const product = await this.productRepo.findOne({
      where: { id: dto.productId },
    });
    if (!product) {
      throw new NotFoundException(`Product not found id = ${dto.productId}`);
    }

    const review = this.reviewRepo.create({
      comment: dto.comment,
      rating: dto.rating,
      product,
      //   userId: dto.userId,
    });
    return this.reviewRepo.save(review);
  }

  async update(id: string, dto: UpdateReviewDto): Promise<Reviews> {
    const review = await this.reviewRepo.findOne({
      where: { id },
      relations: ['product'],
    });

    if (!review) {
      throw new NotFoundException(`Review with id = ${id} not found`);
    }
    Object.assign(review, dto);
    return this.reviewRepo.save(review);
  }

  async findByProduct(productId: string): Promise<Reviews[]> {
    const reviews = await this.reviewRepo.find({
      where: { product: { id: productId } },
      relations: ['product'],
    });
    return reviews;
  }

  async findById(id: string): Promise<Reviews> {
    const review = await this.reviewRepo.findOne({
      where: { id },
      relations: ['product'],
    });

    if (!review) {
      throw new NotFoundException(`Review with id = ${id} not found`);
    }

    return review;
  }

  async delete(id: string): Promise<void> {
    const result = await this.reviewRepo.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Review with id = ${id} not found`);
    }
  }
}
