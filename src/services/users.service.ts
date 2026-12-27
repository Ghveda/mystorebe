import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../models/user.entity.js';
import type { UserResponseDto } from '../models/dto/user.dto.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly users: Repository<User>,
  ) { }

  async findOne(id: number): Promise<UserResponseDto> {
    const user = await this.users.findOne({
      where: { id },
      select: {
        id: true,
        username: true,
        email: true,
        phone: true,
        roleId: true,
      },
    });
    if (!user) throw new NotFoundException('User not found');
    return {
      id: user.id,
      username: user.username,
      email: user.email,
      phone: user.phone,
      roleId: user.roleId,
    };
  }
}
