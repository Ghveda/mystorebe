import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  Min,
  ValidateIf,
} from 'class-validator';

export class CreateProductDto {
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ type: String, example: 'Electronics' })
  title!: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({
    type: String,
    nullable: true,
    example: 'Example description',
  })
  description?: string | null;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({
    type: String,
    nullable: true,
    example: 'https://example.com/product.png',
  })
  imageUrl?: string | null;

  @IsOptional()
  @IsNumber({ allowNaN: false, allowInfinity: false })
  @Min(0)
  @ApiPropertyOptional({
    type: Number,
    nullable: true,
    minimum: 0,
    example: 500,
  })
  costPrice?: number | null;

  @IsOptional()
  @IsNumber({ allowNaN: false, allowInfinity: false })
  @Min(0)
  @ApiPropertyOptional({
    type: Number,
    nullable: true,
    minimum: 0,
    example: 750,
  })
  sellingPrice?: number | null;

  @IsOptional()
  @IsBoolean()
  @ApiPropertyOptional({ type: Boolean, nullable: true, example: false })
  isSold?: boolean | null;

  @IsOptional()
  @IsBoolean()
  @ApiPropertyOptional({ type: Boolean, nullable: true, example: true })
  showProduct?: boolean | null;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(2147483647)
  @ApiPropertyOptional({
    type: Number,
    nullable: true,
    minimum: 0,
    example: 10,
  })
  amount?: number | null;

  @IsInt()
  @Min(1)
  @Max(2147483647)
  @ApiProperty({ type: 'integer', minimum: 1, example: 1 })
  categoryId!: number;

  @IsInt()
  @Min(1)
  @Max(2147483647)
  @ApiProperty({ type: 'integer', minimum: 1, example: 1 })
  companyId!: number;
}

export class UpdateProductDto {
  @ValidateIf((_object, value) => value !== undefined)
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @IsNotEmpty()
  @ApiPropertyOptional({ type: String, example: 'Electronics' })
  title?: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({
    type: String,
    nullable: true,
    example: 'Example description',
  })
  description?: string | null;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({
    type: String,
    nullable: true,
    example: 'https://example.com/product.png',
  })
  imageUrl?: string | null;

  @IsOptional()
  @IsNumber({ allowNaN: false, allowInfinity: false })
  @Min(0)
  @ApiPropertyOptional({
    type: Number,
    nullable: true,
    minimum: 0,
    example: 500,
  })
  costPrice?: number | null;

  @IsOptional()
  @IsNumber({ allowNaN: false, allowInfinity: false })
  @Min(0)
  @ApiPropertyOptional({
    type: Number,
    nullable: true,
    minimum: 0,
    example: 750,
  })
  sellingPrice?: number | null;

  @IsOptional()
  @IsBoolean()
  @ApiPropertyOptional({ type: Boolean, nullable: true, example: false })
  isSold?: boolean | null;

  @IsOptional()
  @IsBoolean()
  @ApiPropertyOptional({ type: Boolean, nullable: true, example: true })
  showProduct?: boolean | null;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(2147483647)
  @ApiPropertyOptional({
    type: Number,
    nullable: true,
    minimum: 0,
    example: 10,
  })
  amount?: number | null;

  @ValidateIf((_object, value) => value !== undefined)
  @IsInt()
  @Min(1)
  @Max(2147483647)
  @ApiPropertyOptional({ type: 'integer', minimum: 1, example: 1 })
  categoryId?: number;

  @ValidateIf((_object, value) => value !== undefined)
  @IsInt()
  @Min(1)
  @Max(2147483647)
  @ApiPropertyOptional({ type: 'integer', minimum: 1, example: 1 })
  companyId?: number;
}

export class ProductResponseDto {
  @ApiProperty({ type: 'integer', minimum: 1, example: 1 })
  id!: number;
  @ApiProperty({ type: String, nullable: true, example: 'Electronics' })
  title!: string | null;
  @ApiProperty({ type: String, nullable: true, example: 'Example description' })
  description!: string | null;
  @ApiProperty({
    type: String,
    nullable: true,
    example: 'https://example.com/product.png',
  })
  imageUrl!: string | null;
  @ApiProperty({ type: Number, nullable: true, minimum: 0, example: 500 })
  costPrice!: number | null;
  @ApiProperty({ type: Number, nullable: true, minimum: 0, example: 750 })
  sellingPrice!: number | null;
  @ApiProperty({ type: Boolean, nullable: true, example: false })
  isSold!: boolean | null;
  @ApiProperty({ type: Boolean, nullable: true, example: true })
  showProduct!: boolean | null;
  @ApiProperty({ type: 'integer', nullable: true, minimum: 0, example: 10 })
  amount!: number | null;
  @ApiProperty({ type: 'integer', minimum: 1, example: 1 })
  categoryId!: number;
  @ApiProperty({ type: 'integer', minimum: 1, example: 1 })
  companyId!: number;
}
