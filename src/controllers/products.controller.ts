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
import {
  CreateProductDto,
  UpdateProductDto,
} from '../models/dto/product.dto.js';
import type { ProductResponseDto } from '../models/dto/product.dto.js';
import { IdParamDto } from '../models/dto/id-param.dto.js';
import { NonEmptyUpdatePipe } from '../pipes/non-empty-update.pipe.js';

@Controller('products')
export class ProductsController {
  constructor(private readonly products: ProductsService) {}

  @Get()
  findAll(): Promise<ProductResponseDto[]> {
    return this.products.findAll();
  }

  @Get(':id')
  findOne(@Param() params: IdParamDto): Promise<ProductResponseDto> {
    return this.products.findOne(params.id);
  }

  @Post()
  create(@Body() data: CreateProductDto): Promise<ProductResponseDto> {
    return this.products.create(data);
  }

  @Patch(':id')
  update(
    @Param() params: IdParamDto,
    @Body(NonEmptyUpdatePipe) data: UpdateProductDto,
  ): Promise<ProductResponseDto> {
    return this.products.update(params.id, data);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param() params: IdParamDto): Promise<void> {
    return this.products.remove(params.id);
  }
}
