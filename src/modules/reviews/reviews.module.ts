import { TypeOrmModule } from '@nestjs/typeorm';
import { Module } from '@nestjs/common';
import { Reviews } from './entities/review.entity';
import { ReviewsService } from './reviews.service';
import { ReviewsController } from './reviews.controller';
import { Product } from '../products/entities/product.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Reviews, Product])],

  providers: [ReviewsService],
  controllers: [ReviewsController],
  exports: [TypeOrmModule],
})
export class ReviewsModule {}
