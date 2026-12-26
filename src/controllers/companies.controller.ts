import { Controller, Get } from '@nestjs/common';
import { CompaniesService } from '../companies/companies.service.js';
import type { Company } from '../models/company.entity.js';

@Controller('companies')
export class CompaniesController {
  constructor(private readonly companies: CompaniesService) {}

  @Get()
  findAll(): Promise<Company[]> {
    return this.companies.findAll();
  }
}
