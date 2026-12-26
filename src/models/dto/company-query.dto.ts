import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsString, Max, Min } from 'class-validator';

export type CompanySortField = 'id' | 'name' | 'establishmentDate';

export class CompanyListQueryDto {
  @IsOptional()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() || undefined : value,
  )
  @IsString()
  @ApiPropertyOptional({ type: String, example: 'store' })
  search?: string;

  @IsOptional()
  @IsIn(['id', 'name', 'establishmentDate'])
  @ApiPropertyOptional({
    enum: ['id', 'name', 'establishmentDate'],
    example: 'name',
  })
  sortBy?: CompanySortField;

  @IsOptional()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.toUpperCase() : value,
  )
  @IsIn(['ASC', 'DESC'])
  @ApiPropertyOptional({ enum: ['ASC', 'DESC'], example: 'ASC' })
  order?: 'ASC' | 'DESC';

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(2147483647)
  @ApiPropertyOptional({ type: 'integer', minimum: 1, example: 1 })
  page?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  @ApiPropertyOptional({
    type: 'integer',
    minimum: 1,
    maximum: 100,
    example: 20,
  })
  limit?: number;
}
