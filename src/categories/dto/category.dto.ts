import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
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
  @ApiProperty({ type: String, example: 'Electronics' })
  title!: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({
    type: String,
    nullable: true,
    example: 'electronics.svg',
  })
  icon?: string | null;

  @IsInt()
  @Min(1)
  @Max(2147483647)
  @ApiProperty({ type: 'integer', minimum: 1, example: 1 })
  companyId!: number;
}

export class UpdateCategoryDto {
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
    example: 'electronics.svg',
  })
  icon?: string | null;

  @ValidateIf((_object, value) => value !== undefined)
  @IsInt()
  @Min(1)
  @Max(2147483647)
  @ApiPropertyOptional({ type: 'integer', minimum: 1, example: 1 })
  companyId?: number;
}

export class CategoryResponseDto {
  @ApiProperty({ type: 'integer', minimum: 1, example: 1 })
  id!: number;
  @ApiProperty({ type: String, nullable: true, example: 'Electronics' })
  title!: string | null;
  @ApiProperty({ type: String, nullable: true, example: 'electronics.svg' })
  icon!: string | null;
  @ApiProperty({ type: 'integer', minimum: 1, example: 1 })
  companyId!: number;
}
