import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository, type FindManyOptions } from 'typeorm';
import { Company } from '../entities/company.entity.js';
import type {
  CreateCompanyDto,
  UpdateCompanyDto,
  CompanyResponseDto,
  CompanyPageDto,
} from '../dto/company.dto.js';
import type { CompanyListQueryDto } from '../dto/company-query.dto.js';
import { handleWriteError } from '../../services/database-errors.js';

@Injectable()
export class CompaniesService {
  constructor(
    @InjectRepository(Company)
    private readonly companies: Repository<Company>,
  ) { }

  async findAll(
    query: CompanyListQueryDto = {},
  ): Promise<CompanyResponseDto[] | CompanyPageDto> {
    const sortBy = query.sortBy ?? 'id';
    const order = query.order ?? 'ASC';
    const options: FindManyOptions<Company> = {
      order: {
        [sortBy]: order,
        ...(sortBy === 'id' ? {} : { id: 'ASC' as const }),
      },
    };
    if (query.search) {
      const keyword = query.search.replace(/[\\%_]/g, '\\$&');
      options.where = { name: ILike('%' + keyword + '%') };
    }
    if (query.page === undefined && query.limit === undefined) {
      const entities = await this.companies.find(options);
      return entities.map((entity) => this.toResponse(entity));
    }
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const [entities, total] = await this.companies.findAndCount({
      ...options,
      skip: (page - 1) * limit,
      take: limit,
    });
    return {
      items: entities.map((entity) => this.toResponse(entity)),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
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
