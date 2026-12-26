import {
  BadRequestException,
  Injectable,
  type PipeTransform,
} from '@nestjs/common';
import type {
  CreateCategoryDto,
  UpdateCategoryDto,
} from '../models/dto/category.dto.js';

@Injectable()
export class CategoryBodyPipe implements PipeTransform<
  unknown,
  UpdateCategoryDto
> {
  constructor(private readonly partial = false) {}

  transform(value: unknown): CreateCategoryDto | UpdateCategoryDto {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
      throw new BadRequestException('Body must be an object');
    }

    const body = value as Record<string, unknown>;
    const keys = Object.keys(body);
    if (keys.some((key) => !['title', 'icon', 'companyId'].includes(key))) {
      throw new BadRequestException('Unknown category field');
    }
    if (this.partial && keys.length === 0) {
      throw new BadRequestException('At least one field is required');
    }

    const result: UpdateCategoryDto = {};
    if (!this.partial || 'title' in body) {
      if (typeof body.title !== 'string' || !body.title.trim()) {
        throw new BadRequestException('title must be a non-empty string');
      }
      result.title = body.title.trim();
    }
    if ('icon' in body) {
      if (body.icon !== null && typeof body.icon !== 'string') {
        throw new BadRequestException('icon must be a string or null');
      }
      result.icon = body.icon;
    }
    if (!this.partial || 'companyId' in body) {
      if (
        typeof body.companyId !== 'number' ||
        !Number.isSafeInteger(body.companyId) ||
        body.companyId <= 0
      ) {
        throw new BadRequestException('companyId must be a positive integer');
      }
      result.companyId = body.companyId;
    }
    return result as CreateCategoryDto | UpdateCategoryDto;
  }
}
