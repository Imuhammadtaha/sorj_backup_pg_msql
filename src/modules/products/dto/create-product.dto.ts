import {
  IsString,
  IsNumber,
  IsOptional,
  IsIn,
  IsArray,
  ArrayNotEmpty,
  IsEmpty,
} from 'class-validator';

export class CreateProductDto {
  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsArray()
  @IsString({ each: true })
  @ArrayNotEmpty()
  productImageURL: string[];

  @IsNumber()
  discountedPrice: number;

  @IsNumber()
  @IsOptional()
  originalPrice?: number;

  @IsIn([
    'basin',
    'commode',
    'urinal',
    'tap',
    'faucet',
    'sink',
    'shower',
    'accessory',
  ])
  type: string;

  @IsNumber()
  quantity: number;

  @IsString()
  categoryId: string;

  @IsArray()
  @IsString({ each: true })
  @ArrayNotEmpty()
  materialOptions: string[];

  @IsArray()
  @IsString({ each: true })
  @ArrayNotEmpty()
  colorOptions: string[];

  @IsNumber()
  weight: number;

  // Auto-generated fields → client se allow nahi
  @IsEmpty()
  createdAt?: Date;

  @IsEmpty()
  updatedAt?: Date;
}
