import 'reflect-metadata';
import { MODULE_METADATA, PATH_METADATA } from '@nestjs/common/constants.js';
import { describe, expect, it } from 'vitest';
import { AppModule } from '../app.module.js';
import { CategoriesController } from './categories.controller.js';
import { CompaniesController } from './companies.controller.js';
import { ProductsController } from './products.controller.js';
import { UsersController } from './users.controller.js';

describe('Store controllers', () => {
  it.each([
    [UsersController, 'users'],
    [CategoriesController, 'categories'],
    [ProductsController, 'products'],
    [CompaniesController, 'companies'],
  ])('registers %s at %s', (controller, path) => {
    const controllers: unknown[] = Reflect.getMetadata(
      MODULE_METADATA.CONTROLLERS,
      AppModule,
    );
    expect(controllers).toContain(controller);
    expect(Reflect.getMetadata(PATH_METADATA, controller)).toBe(path);
  });
});
