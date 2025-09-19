import {
  IsNotEmpty,
  IsNumber,
  IsString,
  IsUUID,
  Min,
  Max,
} from 'class-validator';

export class CreateReviewDto {
  @IsUUID()
  productId: string;

  //   @IsUUID()
  //   userId: string;

  @IsNumber()
  @IsNotEmpty()
  @Min(1)
  @Max(5)
  rating: number;

  @IsString()
  comment: string;
}
