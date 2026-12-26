import { BadRequestException, type PipeTransform } from '@nestjs/common';

type FieldType =
  'name' | 'text' | 'id' | 'date' | 'price' | 'count' | 'boolean';

export interface BodyField {
  type: FieldType;
  required?: boolean;
  nullable?: boolean;
}

export class ObjectBodyPipe<T> implements PipeTransform<unknown, T> {
  constructor(
    private readonly fields: Record<string, BodyField>,
    private readonly partial: boolean,
  ) {}

  transform(value: unknown): T {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
      throw new BadRequestException('Body must be an object');
    }
    const body = value as Record<string, unknown>;
    const keys = Object.keys(body);
    if (this.partial && keys.length === 0) {
      throw new BadRequestException('At least one field is required');
    }
    for (const key of keys) {
      if (!Object.hasOwn(this.fields, key)) {
        throw new BadRequestException(`Unknown field: ${key}`);
      }
    }

    const result: Record<string, unknown> = {};
    for (const [key, field] of Object.entries(this.fields)) {
      if (!Object.hasOwn(body, key)) {
        if (!this.partial && field.required) {
          throw new BadRequestException(`${key} is required`);
        }
        continue;
      }
      const input = body[key];
      if (input === null && field.nullable) {
        result[key] = null;
        continue;
      }
      if (!this.valid(field.type, input)) {
        throw new BadRequestException(`Invalid ${key}`);
      }
      result[key] = field.type === 'name' ? (input as string).trim() : input;
    }
    return result as T;
  }

  private valid(type: FieldType, value: unknown): boolean {
    switch (type) {
      case 'name':
        return typeof value === 'string' && value.trim().length > 0;
      case 'text':
        return typeof value === 'string';
      case 'id':
        return (
          Number.isInteger(value) &&
          Number(value) > 0 &&
          Number(value) <= 2147483647
        );
      case 'count':
        return (
          Number.isInteger(value) &&
          Number(value) >= 0 &&
          Number(value) <= 2147483647
        );
      case 'price':
        return (
          typeof value === 'number' && Number.isFinite(value) && value >= 0
        );
      case 'boolean':
        return typeof value === 'boolean';
      case 'date': {
        if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value))
          return false;
        const date = new Date(value + 'T00:00:00.000Z');
        return (
          !Number.isNaN(date.getTime()) &&
          date.toISOString().slice(0, 10) === value
        );
      }
    }
  }
}
