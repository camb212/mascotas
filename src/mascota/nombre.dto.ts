import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import {  } from './mascotas.module';
import { nombreDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { mascotas } from './especies.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: mascotas) {}

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(id, updateUserDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersService.remove(id);
  }
}
