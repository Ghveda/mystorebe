import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../models/user.entity.js';
import { UserAuthDto } from '../models/dto/user.dto.js';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User)
        private readonly users: Repository<User>,
        private readonly jwtService: JwtService,
    ) { }

    async register(data: UserAuthDto) {
        const user = await this.users.findOneBy({
            email: data.email
        });


        if (user) {
            throw new ConflictException("The user with the email exists");
        }

        const hashedPassword = await bcrypt.hash(data.password, 12);

        const newUser = this.users.create({
            ...data,
            password: hashedPassword,
            roleId: 1
        });

        const savedUser = await this.users.save(newUser);

        const accessToken = await this.jwtService.signAsync({ id: savedUser.id });

        return {
            token: accessToken,
            ...this.toResponse(savedUser)
        }

    }

    async login(data: UserAuthDto) {
        const user = await this.users.findOneBy({
            email: data.email
        });

        if (!user) {
            throw new ConflictException("The password or email is incorrect");
        }

        const comparePassword = await bcrypt.compare(data.password, user.password!);

        if (!comparePassword) {
            throw new ConflictException("The password or email is incorrect");
        }

        const accessToken = await this.jwtService.signAsync({ id: user.id });

        return {
            token: accessToken,
            ...this.toResponse(user)
        }
    }


    private toResponse(entity: User) {
        return {
            id: entity.id,
            username: entity.username,
            email: entity.email,
            phone: entity.phone,
            roleId: entity.roleId
        }
    }
}
