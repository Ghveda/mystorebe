import { BadRequestException, ConflictException } from '@nestjs/common';
import { QueryFailedError } from 'typeorm';

export function handleWriteError(error: unknown, deleting = false): never {
  if (error instanceof QueryFailedError) {
    const code = (error.driverError as { code?: string }).code;
    if (code === '23503') {
      if (deleting)
        throw new ConflictException('Record is referenced by other records');
      throw new BadRequestException('A referenced record does not exist');
    }
    if (code === '23505') throw new ConflictException('Record already exists');
  }
  throw error;
}
