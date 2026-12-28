
import { UsersModule } from './users/users.module.js';
import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { UsersController } from './users/controllers/users.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Address } from './models/address.entity.js';
import { UserRole } from './models/user-role.entity.js';
import { User } from './models/user.entity.js';
import { CompanyCategory } from './models/company-category.entity.js';
import { Social } from './models/social.entity.js';
import { Rating } from './models/rating.entity.js';
import { Subscription } from './models/subscription.entity.js';
import { CategoriesModule } from './categories/categories.module.js';
import { ProductsModule } from './products/products.module.js';
import { CompaniesModule } from './companies/companies.module.js';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './services/jwt-strategy.service.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    CategoriesModule,
    CompaniesModule,
    ProductsModule,
    UsersModule,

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
      Address,
      UserRole,
      User,
      CompanyCategory,
      Social,
      Rating,
      Subscription,
    ]),

    PassportModule.register({
      defaultStrategy: 'jwt',
    }),

    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: '15m' },
    }),
  ],

  controllers: [
    UsersController,
  ],

  providers: [
    JwtStrategy,
  ],
})
export class AppModule { }
