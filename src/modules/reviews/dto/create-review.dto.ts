import {
  IsNotEmpty,
  IsNumber,
  IsString,
  MaxLength,
  MinLength,
  IsUUID,
} from 'class-validator';

export class CreateReviewDto {
  @IsUUID()
  productId: string;

  //   @IsUUID()
  //   userId: string;

  @IsNumber()
  @IsNotEmpty()
  @MinLength(1)
  @MaxLength(5)
  rating: number;

  @IsString()
  comment: string;
}
