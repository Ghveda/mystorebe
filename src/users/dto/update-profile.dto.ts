import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString, Matches, ValidateIf } from 'class-validator';

export class UpdateProfileDto {
  @ApiPropertyOptional({ type: String, example: 'alex' })
  @ValidateIf((_object, value) => value !== undefined)
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @IsNotEmpty()
  username?: string;

  @ApiPropertyOptional({
    type: String,
    example: '15551234567',
    description: 'Phone number as 1–15 digits.',
  })
  @ValidateIf((_object, value) => value !== undefined)
  @IsString()
  @Matches(/^\d{1,15}$/)
  phone?: string;
}
