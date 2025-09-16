import { IsString, IsNumber, IsOptional, IsEmpty, IsIn } from 'class-validator';

export class CreateProductDto {
  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsOptional()
  @IsString({ each: true })
  productImageURL: string[];

  @IsNumber({ allowInfinity: false, allowNaN: false })
  price: number;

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

  @IsNumber({ allowInfinity: false, allowNaN: false })
  quantity: number;

  @IsString()
  categoryId: string;

  @IsEmpty()
  createdAt?: Date;
}
