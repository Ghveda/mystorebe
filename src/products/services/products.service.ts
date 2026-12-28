import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from '../entities/product.entity.js';
import type {
  CreateProductDto,
  UpdateProductDto,
  ProductResponseDto,
} from '../dto/product.dto.js';
import { handleWriteError } from '../../services/database-errors.js';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly products: Repository<Product>,
  ) {}

  async findAll(): Promise<ProductResponseDto[]> {
    const entities = await this.products.find({ order: { id: 'ASC' } });
    return entities.map((entity) => this.toResponse(entity));
  }

  async findOne(id: number): Promise<ProductResponseDto> {
    const entity = await this.products.findOneBy({ id });
    if (!entity) throw new NotFoundException('Product not found');
    return this.toResponse(entity);
  }

  async create(data: CreateProductDto): Promise<ProductResponseDto> {
    try {
      const entity = this.products.create(data);
      return this.toResponse(await this.products.save(entity));
    } catch (error) {
      handleWriteError(error);
    }
  }

  async update(
    id: number,
    data: UpdateProductDto,
  ): Promise<ProductResponseDto> {
    try {
      const result = await this.products.update({ id }, data);
      if (!result.affected) throw new NotFoundException('Product not found');
      return await this.findOne(id);
    } catch (error) {
      handleWriteError(error);
    }
  }

  async remove(id: number): Promise<void> {
    try {
      const result = await this.products.delete({ id });
      if (!result.affected) throw new NotFoundException('Product not found');
    } catch (error) {
      handleWriteError(error, true);
    }
  }

  private toResponse(entity: Product): ProductResponseDto {
    return {
      id: entity.id,
      title: entity.title ?? null,
      description: entity.description ?? null,
      imageUrl: entity.imageUrl ?? null,
      costPrice: entity.costPrice ?? null,
      sellingPrice: entity.sellingPrice ?? null,
      isSold: entity.isSold ?? null,
      showProduct: entity.showProduct ?? null,
      amount: entity.amount ?? null,
      categoryId: entity.categoryId,
      companyId: entity.companyId,
    };
  }
}
