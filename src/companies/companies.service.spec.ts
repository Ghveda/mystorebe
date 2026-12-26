import type { Repository } from 'typeorm';
import { describe, expect, it, vi } from 'vitest';
import { CompaniesService } from './companies.service.js';
import type { Company } from '../models/company.entity.js';

describe('CompaniesService', () => {
  it('returns all companies from the repository', async () => {
    const companies = [{ id: 1, name: 'Example' }];
    const find = vi.fn().mockResolvedValue(companies);
    const repository = { find } as unknown as Repository<Company>;
    const service = new CompaniesService(repository);

    await expect(service.findAll()).resolves.toEqual(companies);
    expect(find).toHaveBeenCalledOnce();
    expect(find).toHaveBeenCalledWith();
  });

  it('returns an empty list when there are no companies', async () => {
    const repository = {
      find: vi.fn().mockResolvedValue([]),
    } as unknown as Repository<Company>;

    await expect(new CompaniesService(repository).findAll()).resolves.toEqual(
      [],
    );
  });
});
