import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CompaniesService } from '../services/companies.service.js';
import {
  CreateCompanyDto,
  UpdateCompanyDto,
} from '../models/dto/company.dto.js';
import type {
  CompanyResponseDto,
  CompanyPageDto,
} from '../models/dto/company.dto.js';
import { IdParamDto } from '../models/dto/id-param.dto.js';
import { NonEmptyUpdatePipe } from '../pipes/non-empty-update.pipe.js';
import { CompanyListQueryDto } from '../models/dto/company-query.dto.js';

@Controller('companies')
export class CompaniesController {
  constructor(private readonly companies: CompaniesService) {}

  @Get()
  findAll(
    @Query() query: CompanyListQueryDto,
  ): Promise<CompanyResponseDto[] | CompanyPageDto> {
    return this.companies.findAll(query);
  }

  @Get(':id')
  findOne(@Param() params: IdParamDto): Promise<CompanyResponseDto> {
    return this.companies.findOne(params.id);
  }

  @Post()
  create(@Body() data: CreateCompanyDto): Promise<CompanyResponseDto> {
    return this.companies.create(data);
  }

  @Patch(':id')
  update(
    @Param() params: IdParamDto,
    @Body(NonEmptyUpdatePipe) data: UpdateCompanyDto,
  ): Promise<CompanyResponseDto> {
    return this.companies.update(params.id, data);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param() params: IdParamDto): Promise<void> {
    return this.companies.remove(params.id);
  }
}
