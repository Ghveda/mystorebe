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
import { CompaniesService } from '../services/companies.service.js';
import { CompanyBodyPipe } from '../pipes/company-body.pipe.js';
import { PositiveIdPipe } from '../pipes/positive-id.pipe.js';
import type {
  CreateCompanyDto,
  UpdateCompanyDto,
  CompanyResponseDto,
} from '../models/dto/company.dto.js';

@Controller('companies')
export class CompaniesController {
  constructor(private readonly companies: CompaniesService) {}

  @Get()
  findAll(): Promise<CompanyResponseDto[]> {
    return this.companies.findAll();
  }

  @Get(':id')
  findOne(
    @Param('id', PositiveIdPipe) id: number,
  ): Promise<CompanyResponseDto> {
    return this.companies.findOne(id);
  }

  @Post()
  create(
    @Body(new CompanyBodyPipe()) data: CreateCompanyDto,
  ): Promise<CompanyResponseDto> {
    return this.companies.create(data);
  }

  @Patch(':id')
  update(
    @Param('id', PositiveIdPipe) id: number,
    @Body(new CompanyBodyPipe(true)) data: UpdateCompanyDto,
  ): Promise<CompanyResponseDto> {
    return this.companies.update(id, data);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', PositiveIdPipe) id: number): Promise<void> {
    return this.companies.remove(id);
  }
}
