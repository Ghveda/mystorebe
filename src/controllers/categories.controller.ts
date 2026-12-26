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
import { CategoriesService } from '../services/categories.service.js';
import {
  CreateCategoryDto,
  UpdateCategoryDto,
} from '../models/dto/category.dto.js';
import type { CategoryResponseDto } from '../models/dto/category.dto.js';
import { IdParamDto } from '../models/dto/id-param.dto.js';
import { NonEmptyUpdatePipe } from '../pipes/non-empty-update.pipe.js';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categories: CategoriesService) {}

  @Get()
  findAll(): Promise<CategoryResponseDto[]> {
    return this.categories.findAll();
  }

  @Get(':id')
  findOne(@Param() params: IdParamDto): Promise<CategoryResponseDto> {
    return this.categories.findOne(params.id);
  }

  @Post()
  create(@Body() data: CreateCategoryDto): Promise<CategoryResponseDto> {
    return this.categories.create(data);
  }

  @Patch(':id')
  update(
    @Param() params: IdParamDto,
    @Body(NonEmptyUpdatePipe) data: UpdateCategoryDto,
  ): Promise<CategoryResponseDto> {
    return this.categories.update(params.id, data);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param() params: IdParamDto): Promise<void> {
    return this.categories.remove(params.id);
  }
}
