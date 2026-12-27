import {
  ApiTags,
  ApiOperation,
  ApiOkResponse,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiConflictResponse,
  ApiExtraModels,
  getSchemaPath,
} from '@nestjs/swagger';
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
import {
  CompanyResponseDto,
  CompanyPageDto,
} from '../models/dto/company.dto.js';
import { IdParamDto } from '../models/dto/id-param.dto.js';
import { NonEmptyUpdatePipe } from '../pipes/non-empty-update.pipe.js';
import { CompanyListQueryDto } from '../models/dto/company-query.dto.js';

@ApiTags('companies')
@ApiExtraModels(CompanyResponseDto, CompanyPageDto)
@Controller('companies')
export class CompaniesController {
  constructor(private readonly companies: CompaniesService) { }

  @Get()
  @ApiBadRequestResponse({ description: 'Invalid query parameters' })
  @ApiOperation({
    summary: 'List companies with optional search, sorting and pagination',
  })
  @ApiOkResponse({
    schema: {
      oneOf: [
        { type: 'array', items: { $ref: getSchemaPath(CompanyResponseDto) } },
        { $ref: getSchemaPath(CompanyPageDto) },
      ],
    },
  })
  findAll(
    @Query() query: CompanyListQueryDto,
  ): Promise<CompanyResponseDto[] | CompanyPageDto> {
    return this.companies.findAll(query);
  }

  @Get(':id')
  @ApiBadRequestResponse({ description: 'Invalid ID' })
  @ApiOperation({ summary: 'Get company by ID' })
  @ApiOkResponse({ type: CompanyResponseDto })
  @ApiNotFoundResponse({ description: 'Company not found' })
  findOne(@Param() params: IdParamDto): Promise<CompanyResponseDto> {
    return this.companies.findOne(params.id);
  }

  @Post()
  @ApiOperation({ summary: 'Create company' })
  @ApiCreatedResponse({ type: CompanyResponseDto })
  @ApiBadRequestResponse({
    description: 'Invalid input or referenced record not found',
  })
  create(@Body() data: CreateCompanyDto): Promise<CompanyResponseDto> {
    return this.companies.create(data);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update company' })
  @ApiOkResponse({ type: CompanyResponseDto })
  @ApiBadRequestResponse({
    description: 'Invalid input or referenced record not found',
  })
  @ApiNotFoundResponse({ description: 'Company not found' })
  update(
    @Param() params: IdParamDto,
    @Body(NonEmptyUpdatePipe) data: UpdateCompanyDto,
  ): Promise<CompanyResponseDto> {
    return this.companies.update(params.id, data);
  }

  @Delete(':id')
  @ApiBadRequestResponse({ description: 'Invalid ID' })
  @ApiOperation({ summary: 'Delete company' })
  @ApiNoContentResponse({ description: 'Company deleted' })
  @ApiNotFoundResponse({ description: 'Company not found' })
  @ApiConflictResponse({ description: 'Record is referenced by other records' })
  @HttpCode(204)
  remove(@Param() params: IdParamDto): Promise<void> {
    return this.companies.remove(params.id);
  }
}
