export class CreateCategoryDto {
  title!: string;
  icon?: string | null;
  companyId!: number;
}

export class UpdateCategoryDto {
  title?: string;
  icon?: string | null;
  companyId?: number;
}

export class CategoryResponseDto {
  id!: number;
  title!: string | null;
  icon!: string | null;
  companyId!: number;
}
