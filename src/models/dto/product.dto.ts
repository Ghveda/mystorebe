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
  title!: string;

  @IsOptional()
  @IsString()
  description?: string | null;

  @IsOptional()
  @IsString()
  imageUrl?: string | null;

  @IsOptional()
  @IsNumber({ allowNaN: false, allowInfinity: false })
  @Min(0)
  costPrice?: number | null;

  @IsOptional()
  @IsNumber({ allowNaN: false, allowInfinity: false })
  @Min(0)
  sellingPrice?: number | null;

  @IsOptional()
  @IsBoolean()
  isSold?: boolean | null;

  @IsOptional()
  @IsBoolean()
  showProduct?: boolean | null;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(2147483647)
  amount?: number | null;

  @IsInt()
  @Min(1)
  @Max(2147483647)
  categoryId!: number;

  @IsInt()
  @Min(1)
  @Max(2147483647)
  companyId!: number;
}

export class UpdateProductDto {
  @ValidateIf((_object, value) => value !== undefined)
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @IsNotEmpty()
  title?: string;

  @IsOptional()
  @IsString()
  description?: string | null;

  @IsOptional()
  @IsString()
  imageUrl?: string | null;

  @IsOptional()
  @IsNumber({ allowNaN: false, allowInfinity: false })
  @Min(0)
  costPrice?: number | null;

  @IsOptional()
  @IsNumber({ allowNaN: false, allowInfinity: false })
  @Min(0)
  sellingPrice?: number | null;

  @IsOptional()
  @IsBoolean()
  isSold?: boolean | null;

  @IsOptional()
  @IsBoolean()
  showProduct?: boolean | null;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(2147483647)
  amount?: number | null;

  @ValidateIf((_object, value) => value !== undefined)
  @IsInt()
  @Min(1)
  @Max(2147483647)
  categoryId?: number;

  @ValidateIf((_object, value) => value !== undefined)
  @IsInt()
  @Min(1)
  @Max(2147483647)
  companyId?: number;
}

export class ProductResponseDto {
  id!: number;
  title!: string | null;
  description!: string | null;
  imageUrl!: string | null;
  costPrice!: number | null;
  sellingPrice!: number | null;
  isSold!: boolean | null;
  showProduct!: boolean | null;
  amount!: number | null;
  categoryId!: number;
  companyId!: number;
}
