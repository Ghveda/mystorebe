import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class UserResponseDto {
  @ApiProperty({ type: 'integer', example: 1 })
  id!: number;

  @ApiProperty({ type: String, nullable: true, example: 'alex' })
  username!: string | null;

  @ApiProperty({ type: String, nullable: true, example: 'alex@example.com' })
  email!: string | null;

  @ApiProperty({ type: String, nullable: true, example: '15551234567' })
  phone!: string | null;

  @ApiProperty({ type: 'integer', example: 1 })
  roleId!: number;
}

export class UserAuthResponseDto extends UserResponseDto {
  @ApiProperty({ type: String, example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0.KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30' })
  token!: string;
}

export class UserAuthDto {
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @MinLength(8)
  @IsNotEmpty()
  password: string;
}