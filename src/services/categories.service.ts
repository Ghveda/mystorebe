import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import { Category } from '../models/category.entity.js';
import type {
  CategoryResponseDto,
  CreateCategoryDto,
  UpdateCategoryDto,
} from '../models/dto/category.dto.js';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categories: Repository<Category>,
  ) {}

  async findAll(): Promise<CategoryResponseDto[]> {
    const categories = await this.categories.find({ order: { id: 'ASC' } });
    return categories.map((category) => this.toResponse(category));
  }

  async findOne(id: number): Promise<CategoryResponseDto> {
    const category = await this.categories.findOneBy({ id });
    if (!category) throw new NotFoundException('Category not found');
    return this.toResponse(category);
  }

  async create(data: CreateCategoryDto): Promise<CategoryResponseDto> {
    try {
      const category = this.categories.create(data);
      return this.toResponse(await this.categories.save(category));
    } catch (error) {
      this.handleForeignKeyError(error, 'Company not found');
    }
  }

  async update(
    id: number,
    data: UpdateCategoryDto,
  ): Promise<CategoryResponseDto> {
    try {
      const result = await this.categories.update({ id }, data);
      if (!result.affected) throw new NotFoundException('Category not found');
      return await this.findOne(id);
    } catch (error) {
      this.handleForeignKeyError(error, 'Company not found');
    }
  }

  async remove(id: number): Promise<void> {
    try {
      const result = await this.categories.delete({ id });
      if (!result.affected) throw new NotFoundException('Category not found');
    } catch (error) {
      this.handleForeignKeyError(
        error,
        'Category is referenced by other records',
      );
    }
  }

  private toResponse(category: Category): CategoryResponseDto {
    return {
      id: category.id,
      title: category.title,
      icon: category.icon ?? null,
      companyId: category.companyId,
    };
  }

  private handleForeignKeyError(error: unknown, message: string): never {
    if (
      error instanceof QueryFailedError &&
      (error.driverError as { code?: string }).code === '23503'
    ) {
      if (message === 'Company not found')
        throw new BadRequestException(message);
      throw new ConflictException(message);
    }
    throw error;
  }
}
