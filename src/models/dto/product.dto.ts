export class CreateProductDto {
  title!: string;
  description?: string | null;
  imageUrl?: string | null;
  costPrice?: number | null;
  sellingPrice?: number | null;
  isSold?: boolean | null;
  showProduct?: boolean | null;
  amount?: number | null;
  categoryId!: number;
  companyId!: number;
}

export type UpdateProductDto = Partial<CreateProductDto>;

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
