import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ProductsService } from '../services/products.service.js';
import { ProductBodyPipe } from '../pipes/product-body.pipe.js';
import { PositiveIdPipe } from '../pipes/positive-id.pipe.js';
import type {
  CreateProductDto,
  UpdateProductDto,
  ProductResponseDto,
} from '../models/dto/product.dto.js';

@Controller('products')
export class ProductsController {
  constructor(private readonly products: ProductsService) {}

  @Get()
  findAll(): Promise<ProductResponseDto[]> {
    return this.products.findAll();
  }

  @Get(':id')
  findOne(
    @Param('id', PositiveIdPipe) id: number,
  ): Promise<ProductResponseDto> {
    return this.products.findOne(id);
  }

  @Post()
  create(
    @Body(new ProductBodyPipe()) data: CreateProductDto,
  ): Promise<ProductResponseDto> {
    return this.products.create(data);
  }

  @Patch(':id')
  update(
    @Param('id', PositiveIdPipe) id: number,
    @Body(new ProductBodyPipe(true)) data: UpdateProductDto,
  ): Promise<ProductResponseDto> {
    return this.products.update(id, data);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', PositiveIdPipe) id: number): Promise<void> {
    return this.products.remove(id);
  }
}
