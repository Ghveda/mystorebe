import { BadRequestException, type PipeTransform } from '@nestjs/common';

export class NonEmptyUpdatePipe implements PipeTransform {
  transform(value: unknown): unknown {
    if (
      !value ||
      typeof value !== 'object' ||
      Array.isArray(value) ||
      !Object.values(value).some((field) => field !== undefined)
    ) {
      throw new BadRequestException('At least one field is required');
    }
    return value;
  }
}
