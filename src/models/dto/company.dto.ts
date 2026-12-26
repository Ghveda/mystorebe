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
  name!: string;

  @IsOptional()
  @IsString()
  description?: string | null;

  @IsOptional()
  @IsString()
  logoUrl?: string | null;

  @IsOptional()
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  @IsDateString({ strict: true })
  establishmentDate?: string | null;

  @IsInt()
  @Min(1)
  @Max(2147483647)
  addressId!: number;

  @IsInt()
  @Min(1)
  @Max(2147483647)
  companyCategoryId!: number;

  @IsInt()
  @Min(1)
  @Max(2147483647)
  userId!: number;
}

export class UpdateCompanyDto {
  @ValidateIf((_object, value) => value !== undefined)
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @IsNotEmpty()
  name?: string;

  @IsOptional()
  @IsString()
  description?: string | null;

  @IsOptional()
  @IsString()
  logoUrl?: string | null;

  @IsOptional()
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  @IsDateString({ strict: true })
  establishmentDate?: string | null;

  @ValidateIf((_object, value) => value !== undefined)
  @IsInt()
  @Min(1)
  @Max(2147483647)
  addressId?: number;

  @ValidateIf((_object, value) => value !== undefined)
  @IsInt()
  @Min(1)
  @Max(2147483647)
  companyCategoryId?: number;

  @ValidateIf((_object, value) => value !== undefined)
  @IsInt()
  @Min(1)
  @Max(2147483647)
  userId?: number;
}

export class CompanyResponseDto {
  id!: number;
  name!: string | null;
  description!: string | null;
  logoUrl!: string | null;
  establishmentDate!: string | null;
  addressId!: number;
  companyCategoryId!: number;
  userId!: number;
}
export class CompanyPageDto {
  items!: CompanyResponseDto[];
  total!: number;
  page!: number;
  limit!: number;
  totalPages!: number;
}
