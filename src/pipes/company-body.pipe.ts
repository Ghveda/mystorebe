import type {
  CreateCompanyDto,
  UpdateCompanyDto,
} from '../models/dto/company.dto.js';
import { ObjectBodyPipe, type BodyField } from './object-body.pipe.js';

const fields: Record<string, BodyField> = {
  name: { type: 'name', required: true },
  description: { type: 'text', nullable: true },
  logoUrl: { type: 'text', nullable: true },
  establishmentDate: { type: 'date', nullable: true },
  addressId: { type: 'id', required: true },
  companyCategoryId: { type: 'id', required: true },
  userId: { type: 'id', required: true },
};

export class CompanyBodyPipe extends ObjectBodyPipe<
  CreateCompanyDto | UpdateCompanyDto
> {
  constructor(partial = false) {
    super(fields, partial);
  }
}
