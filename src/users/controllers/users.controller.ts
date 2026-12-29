import { Body, Controller, ForbiddenException, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { UsersService } from '../services/users.service.js';
import { IdParamDto } from '../../models/dto/id-param.dto.js';
import { UserAuthDto, UserAuthResponseDto, UserResponseDto } from '../dto/user.dto.js';
import { AuthService } from '../services/auth.service.js';
import { UpdateProfileDto } from '../dto/update-profile.dto.js';
import { JwtAuthGuard } from '../../guards/jwt-auth.guard.js';
import { CurrentUser } from '../../decorators/current-user.decorator.js';
import { AuthenticatedUser } from '../../types/user.type.js';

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

  @Put(':id')
  @ApiOperation({ summary: 'Update a user by ID' })
  @ApiOkResponse({ type: UserResponseDto })
  @ApiBadRequestResponse({ description: 'Invalid ID' })
  @ApiNotFoundResponse({ description: 'User not found' })
  @UseGuards(JwtAuthGuard)
  update(@Param() params: IdParamDto, @Body() body: UpdateProfileDto, @CurrentUser() user: AuthenticatedUser): Promise<UserResponseDto> {
    if (params.id !== user.id) {
      throw new ForbiddenException("You dont have access to change the user");
    }

    return this.users.update(params.id, body);
  }

  @Post('register')
  @ApiOperation({ summary: 'Register user' })
  @ApiOkResponse({ type: UserAuthResponseDto })
  @ApiBadRequestResponse({ description: 'Invalid Credentials' })
  @ApiNotFoundResponse({ description: 'Invalid Credentials' })
  register(@Body() data: UserAuthDto): Promise<UserAuthResponseDto> {
    return this.authService.register(data);
  }

  @Post('login')
  @ApiOperation({ summary: 'Login user' })
  @ApiOkResponse({ type: UserAuthResponseDto })
  @ApiBadRequestResponse({ description: 'Invalid Credentials' })
  @ApiNotFoundResponse({ description: 'Invalid Credentials' })
  login(@Body() data: UserAuthDto): Promise<UserAuthResponseDto> {
    return this.authService.login(data);
  }
}
