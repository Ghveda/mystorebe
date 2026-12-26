export class CreateCompanyDto {
  name!: string;
  description?: string | null;
  logoUrl?: string | null;
  establishmentDate?: string | null;
  addressId!: number;
  companyCategoryId!: number;
  userId!: number;
}

export type UpdateCompanyDto = Partial<CreateCompanyDto>;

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
