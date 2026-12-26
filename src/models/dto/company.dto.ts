import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  Max,
  Min,
  ValidateIf,
} from 'class-validator';

export class CreateCompanyDto {
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ type: String, example: 'Example Store' })
  name!: string;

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
    example: 'https://example.com/logo.png',
  })
  logoUrl?: string | null;

  @IsOptional()
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  @IsDateString({ strict: true })
  @ApiPropertyOptional({
    type: String,
    nullable: true,
    format: 'date',
    example: '2020-01-15',
  })
  establishmentDate?: string | null;

  @IsInt()
  @Min(1)
  @Max(2147483647)
  @ApiProperty({ type: 'integer', minimum: 1, example: 1 })
  addressId!: number;

  @IsInt()
  @Min(1)
  @Max(2147483647)
  @ApiProperty({ type: 'integer', minimum: 1, example: 1 })
  companyCategoryId!: number;

  @IsInt()
  @Min(1)
  @Max(2147483647)
  @ApiProperty({ type: 'integer', minimum: 1, example: 1 })
  userId!: number;
}

export class UpdateCompanyDto {
  @ValidateIf((_object, value) => value !== undefined)
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @IsNotEmpty()
  @ApiPropertyOptional({ type: String, example: 'Example Store' })
  name?: string;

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
    example: 'https://example.com/logo.png',
  })
  logoUrl?: string | null;

  @IsOptional()
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  @IsDateString({ strict: true })
  @ApiPropertyOptional({
    type: String,
    nullable: true,
    format: 'date',
    example: '2020-01-15',
  })
  establishmentDate?: string | null;

  @ValidateIf((_object, value) => value !== undefined)
  @IsInt()
  @Min(1)
  @Max(2147483647)
  @ApiPropertyOptional({ type: 'integer', minimum: 1, example: 1 })
  addressId?: number;

  @ValidateIf((_object, value) => value !== undefined)
  @IsInt()
  @Min(1)
  @Max(2147483647)
  @ApiPropertyOptional({ type: 'integer', minimum: 1, example: 1 })
  companyCategoryId?: number;

  @ValidateIf((_object, value) => value !== undefined)
  @IsInt()
  @Min(1)
  @Max(2147483647)
  @ApiPropertyOptional({ type: 'integer', minimum: 1, example: 1 })
  userId?: number;
}

export class CompanyResponseDto {
  @ApiProperty({ type: 'integer', minimum: 1, example: 1 })
  id!: number;
  @ApiProperty({ type: String, nullable: true, example: 'Example Store' })
  name!: string | null;
  @ApiProperty({ type: String, nullable: true, example: 'Example description' })
  description!: string | null;
  @ApiProperty({
    type: String,
    nullable: true,
    example: 'https://example.com/logo.png',
  })
  logoUrl!: string | null;
  @ApiProperty({
    type: String,
    nullable: true,
    format: 'date',
    example: '2020-01-15',
  })
  establishmentDate!: string | null;
  @ApiProperty({ type: 'integer', minimum: 1, example: 1 })
  addressId!: number;
  @ApiProperty({ type: 'integer', minimum: 1, example: 1 })
  companyCategoryId!: number;
  @ApiProperty({ type: 'integer', minimum: 1, example: 1 })
  userId!: number;
}
export class CompanyPageDto {
  @ApiProperty({ type: () => [CompanyResponseDto] })
  items!: CompanyResponseDto[];
  @ApiProperty({ type: Number, example: 25 })
  total!: number;
  @ApiProperty({ type: 'integer', minimum: 1, example: 1 })
  page!: number;
  @ApiProperty({ type: 'integer', minimum: 1, maximum: 100, example: 20 })
  limit!: number;
  @ApiProperty({ type: Number, example: 2 })
  totalPages!: number;
}
