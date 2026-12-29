import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity.js';
import type { UserResponseDto } from '../dto/user.dto.js';
import { UpdateProfileDto } from '../dto/update-profile.dto.js';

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
    return this.toResponse(user);
  }

  async update(id: number, body: UpdateProfileDto): Promise<UserResponseDto> {
    const user = await this.findOne(id);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    user.phone = body.phone ?? user.phone;
    user.username = body.username ?? user.username;

    const updatedUser = await this.users.save(user);

    return this.toResponse(updatedUser);
  }

  private toResponse(user: User): UserResponseDto {
    return {
      id: user.id,
      username: user.username,
      email: user.email,
      phone: user.phone,
      roleId: user.roleId,
    }
  }
}
