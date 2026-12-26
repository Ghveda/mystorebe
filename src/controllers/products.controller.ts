import {
  ApiTags,
  ApiOperation,
  ApiOkResponse,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiConflictResponse,
} from '@nestjs/swagger';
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
import { ProductResponseDto } from '../models/dto/product.dto.js';
import { IdParamDto } from '../models/dto/id-param.dto.js';
import { NonEmptyUpdatePipe } from '../pipes/non-empty-update.pipe.js';

@ApiTags('products')
@Controller('products')
export class ProductsController {
  constructor(private readonly products: ProductsService) {}

  @Get()
  @ApiOperation({ summary: 'List products' })
  @ApiOkResponse({ type: ProductResponseDto, isArray: true })
  findAll(): Promise<ProductResponseDto[]> {
    return this.products.findAll();
  }

  @Get(':id')
  @ApiBadRequestResponse({ description: 'Invalid ID' })
  @ApiOperation({ summary: 'Get product by ID' })
  @ApiOkResponse({ type: ProductResponseDto })
  @ApiNotFoundResponse({ description: 'Product not found' })
  findOne(@Param() params: IdParamDto): Promise<ProductResponseDto> {
    return this.products.findOne(params.id);
  }

  @Post()
  @ApiOperation({ summary: 'Create product' })
  @ApiCreatedResponse({ type: ProductResponseDto })
  @ApiBadRequestResponse({
    description: 'Invalid input or referenced record not found',
  })
  create(@Body() data: CreateProductDto): Promise<ProductResponseDto> {
    return this.products.create(data);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update product' })
  @ApiOkResponse({ type: ProductResponseDto })
  @ApiBadRequestResponse({
    description: 'Invalid input or referenced record not found',
  })
  @ApiNotFoundResponse({ description: 'Product not found' })
  update(
    @Param() params: IdParamDto,
    @Body(NonEmptyUpdatePipe) data: UpdateProductDto,
  ): Promise<ProductResponseDto> {
    return this.products.update(params.id, data);
  }

  @Delete(':id')
  @ApiBadRequestResponse({ description: 'Invalid ID' })
  @ApiOperation({ summary: 'Delete product' })
  @ApiNoContentResponse({ description: 'Product deleted' })
  @ApiNotFoundResponse({ description: 'Product not found' })
  @ApiConflictResponse({ description: 'Record is referenced by other records' })
  @HttpCode(204)
  remove(@Param() params: IdParamDto): Promise<void> {
    return this.products.remove(params.id);
  }
}
