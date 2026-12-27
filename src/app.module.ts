
import { UsersService } from './services/users.service.js';
import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppService } from './services/app.service.js';
import { CategoriesController } from './controllers/categories.controller.js';
import { CompaniesController } from './controllers/companies.controller.js';
import { ProductsController } from './controllers/products.controller.js';
import { UsersController } from './controllers/users.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Company } from './models/company.entity.js';
import { Address } from './models/address.entity.js';
import { UserRole } from './models/user-role.entity.js';
import { User } from './models/user.entity.js';
import { CompanyCategory } from './models/company-category.entity.js';
import { Social } from './models/social.entity.js';
import { Category } from './models/category.entity.js';
import { Product } from './models/product.entity.js';
import { Rating } from './models/rating.entity.js';
import { Subscription } from './models/subscription.entity.js';
import { CategoriesService } from './services/categories.service.js';
import { ProductsService } from './services/products.service.js';
import { CompaniesService } from './services/companies.service.js';
import { AuthService } from './services/auth.service.js';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './services/jwt-strategy.service.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'my-store-benest',
    }),

    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      autoLoadEntities: true,
      synchronize: false,
    }),

    TypeOrmModule.forFeature([
      Company,
      Address,
      UserRole,
      User,
      CompanyCategory,
      Social,
      Category,
      Product,
      Rating,
      Subscription,
    ]),

    PassportModule.register({
      defaultStrategy: 'jwt',
    }),

    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: '15m' },
    }),
  ],

  controllers: [
    UsersController,
    CategoriesController,
    ProductsController,
    CompaniesController,
  ],

  providers: [
    AppService,
    CompaniesService,
    CategoriesService,
    ProductsService,
    UsersService,
    AuthService,
    JwtStrategy,
  ],
})
export class AppModule { }
