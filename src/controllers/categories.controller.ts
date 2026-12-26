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
import { CategoriesService } from '../services/categories.service.js';
import {
  CreateCategoryDto,
  UpdateCategoryDto,
} from '../models/dto/category.dto.js';
import { CategoryResponseDto } from '../models/dto/category.dto.js';
import { IdParamDto } from '../models/dto/id-param.dto.js';
import { NonEmptyUpdatePipe } from '../pipes/non-empty-update.pipe.js';

@ApiTags('categories')
@Controller('categories')
export class CategoriesController {
  constructor(private readonly categories: CategoriesService) {}

  @Get()
  @ApiOperation({ summary: 'List categories' })
  @ApiOkResponse({ type: CategoryResponseDto, isArray: true })
  findAll(): Promise<CategoryResponseDto[]> {
    return this.categories.findAll();
  }

  @Get(':id')
  @ApiBadRequestResponse({ description: 'Invalid ID' })
  @ApiOperation({ summary: 'Get category by ID' })
  @ApiOkResponse({ type: CategoryResponseDto })
  @ApiNotFoundResponse({ description: 'Category not found' })
  findOne(@Param() params: IdParamDto): Promise<CategoryResponseDto> {
    return this.categories.findOne(params.id);
  }

  @Post()
  @ApiOperation({ summary: 'Create category' })
  @ApiCreatedResponse({ type: CategoryResponseDto })
  @ApiBadRequestResponse({
    description: 'Invalid input or referenced record not found',
  })
  create(@Body() data: CreateCategoryDto): Promise<CategoryResponseDto> {
    return this.categories.create(data);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update category' })
  @ApiOkResponse({ type: CategoryResponseDto })
  @ApiBadRequestResponse({
    description: 'Invalid input or referenced record not found',
  })
  @ApiNotFoundResponse({ description: 'Category not found' })
  update(
    @Param() params: IdParamDto,
    @Body(NonEmptyUpdatePipe) data: UpdateCategoryDto,
  ): Promise<CategoryResponseDto> {
    return this.categories.update(params.id, data);
  }

  @Delete(':id')
  @ApiBadRequestResponse({ description: 'Invalid ID' })
  @ApiOperation({ summary: 'Delete category' })
  @ApiNoContentResponse({ description: 'Category deleted' })
  @ApiNotFoundResponse({ description: 'Category not found' })
  @ApiConflictResponse({ description: 'Record is referenced by other records' })
  @HttpCode(204)
  remove(@Param() params: IdParamDto): Promise<void> {
    return this.categories.remove(params.id);
  }
}
