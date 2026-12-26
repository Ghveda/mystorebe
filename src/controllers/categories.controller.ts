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
import { CategoryBodyPipe } from '../pipes/category-body.pipe.js';
import type {
  CategoryResponseDto,
  CreateCategoryDto,
  UpdateCategoryDto,
} from '../models/dto/category.dto.js';
import { PositiveIdPipe } from '../pipes/positive-id.pipe.js';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categories: CategoriesService) {}

  @Get()
  findAll(): Promise<CategoryResponseDto[]> {
    return this.categories.findAll();
  }

  @Get(':id')
  findOne(
    @Param('id', PositiveIdPipe) id: number,
  ): Promise<CategoryResponseDto> {
    return this.categories.findOne(id);
  }

  @Post()
  create(
    @Body(new CategoryBodyPipe()) data: CreateCategoryDto,
  ): Promise<CategoryResponseDto> {
    return this.categories.create(data);
  }

  @Patch(':id')
  update(
    @Param('id', PositiveIdPipe) id: number,
    @Body(new CategoryBodyPipe(true)) data: UpdateCategoryDto,
  ): Promise<CategoryResponseDto> {
    return this.categories.update(id, data);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', PositiveIdPipe) id: number): Promise<void> {
    return this.categories.remove(id);
  }
}
