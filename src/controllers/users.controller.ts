import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { UsersService } from '../services/users.service.js';
import { IdParamDto } from '../models/dto/id-param.dto.js';
import { UserAuthDto, UserAuthResponseDto, UserResponseDto } from '../models/dto/user.dto.js';
import { AuthService } from '../services/auth.service.js';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private readonly users: UsersService, private readonly authService: AuthService) { }

  @Get(':id')
  @ApiOperation({ summary: 'Get a user by ID' })
  @ApiOkResponse({ type: UserResponseDto })
  @ApiBadRequestResponse({ description: 'Invalid ID' })
  @ApiNotFoundResponse({ description: 'User not found' })
  findOne(@Param() params: IdParamDto): Promise<UserResponseDto> {
    return this.users.findOne(params.id);
  }


  @Post('register')
  register(@Body() data: UserAuthDto): Promise<UserAuthResponseDto> {
    return this.authService.register(data);
  }

  @Post('login')
  login(@Body() data: UserAuthDto): Promise<UserAuthResponseDto> {
    return this.authService.login(data);

  }
}
