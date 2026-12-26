import { Transform } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  Min,
  ValidateIf,
} from 'class-validator';

export class CreateCategoryDto {
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @IsNotEmpty()
  title!: string;

  @IsOptional()
  @IsString()
  icon?: string | null;

  @IsInt()
  @Min(1)
  @Max(2147483647)
  companyId!: number;
}

export class UpdateCategoryDto {
  @ValidateIf((_object, value) => value !== undefined)
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @IsNotEmpty()
  title?: string;

  @IsOptional()
  @IsString()
  icon?: string | null;

  @ValidateIf((_object, value) => value !== undefined)
  @IsInt()
  @Min(1)
  @Max(2147483647)
  companyId?: number;
}

export class CategoryResponseDto {
  id!: number;
  title!: string | null;
  icon!: string | null;
  companyId!: number;
}
