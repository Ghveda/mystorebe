import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Company } from '../models/company.entity.js';
import type {
  CreateCompanyDto,
  UpdateCompanyDto,
  CompanyResponseDto,
} from '../models/dto/company.dto.js';
import { handleWriteError } from './database-errors.js';

@Injectable()
export class CompaniesService {
  constructor(
    @InjectRepository(Company)
    private readonly companies: Repository<Company>,
  ) {}

  async findAll(): Promise<CompanyResponseDto[]> {
    const entities = await this.companies.find({ order: { id: 'ASC' } });
    return entities.map((entity) => this.toResponse(entity));
  }

  async findOne(id: number): Promise<CompanyResponseDto> {
    const entity = await this.companies.findOneBy({ id });
    if (!entity) throw new NotFoundException('Company not found');
    return this.toResponse(entity);
  }

  async create(data: CreateCompanyDto): Promise<CompanyResponseDto> {
    try {
      const entity = this.companies.create(data);
      return this.toResponse(await this.companies.save(entity));
    } catch (error) {
      handleWriteError(error);
    }
  }

  async update(
    id: number,
    data: UpdateCompanyDto,
  ): Promise<CompanyResponseDto> {
    try {
      const result = await this.companies.update({ id }, data);
      if (!result.affected) throw new NotFoundException('Company not found');
      return await this.findOne(id);
    } catch (error) {
      handleWriteError(error);
    }
  }

  async remove(id: number): Promise<void> {
    try {
      const result = await this.companies.delete({ id });
      if (!result.affected) throw new NotFoundException('Company not found');
    } catch (error) {
      handleWriteError(error, true);
    }
  }

  private toResponse(entity: Company): CompanyResponseDto {
    return {
      id: entity.id,
      name: entity.name ?? null,
      description: entity.description ?? null,
      logoUrl: entity.logoUrl ?? null,
      establishmentDate: entity.establishmentDate ?? null,
      addressId: entity.addressId,
      companyCategoryId: entity.companyCategoryId,
      userId: entity.userId,
    };
  }
}
