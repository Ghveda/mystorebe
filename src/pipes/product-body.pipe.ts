import type {
  CreateProductDto,
  UpdateProductDto,
} from '../models/dto/product.dto.js';
import { ObjectBodyPipe, type BodyField } from './object-body.pipe.js';

const fields: Record<string, BodyField> = {
  title: { type: 'name', required: true },
  description: { type: 'text', nullable: true },
  imageUrl: { type: 'text', nullable: true },
  costPrice: { type: 'price', nullable: true },
  sellingPrice: { type: 'price', nullable: true },
  isSold: { type: 'boolean', nullable: true },
  showProduct: { type: 'boolean', nullable: true },
  amount: { type: 'count', nullable: true },
  categoryId: { type: 'id', required: true },
  companyId: { type: 'id', required: true },
};

export class ProductBodyPipe extends ObjectBodyPipe<
  CreateProductDto | UpdateProductDto
> {
  constructor(partial = false) {
    super(fields, partial);
  }
}
