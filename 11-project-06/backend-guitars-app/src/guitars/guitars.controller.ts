import { Body, Controller, Get, Param, Post } from '@nestjs/common';

import { GuitarsService } from './guitars.service';
import { CreateGuitarDto } from './dto/create-guitar.dto';

@Controller('guitars')
export class GuitarsController {
  constructor(private readonly guitarsService: GuitarsService) {}

  @Get()
  async findAll() {
    return await this.guitarsService.findAll();
  }

  @Get('seed')
  async seed() {
    return await this.guitarsService.seed();
  }

  // TODO: Implementar el método findOne
  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.guitarsService.findOne(id);
  }
  
  @Post()
  async create(@Body() createGuitarDto: CreateGuitarDto) {
    return await this.guitarsService.create(createGuitarDto);
  }    
}