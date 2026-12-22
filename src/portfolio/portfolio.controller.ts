import { Body, Controller, Get, Put } from '@nestjs/common';
import { PortfolioService } from './portfolio.service.js';

@Controller('portfolio')
export class PortfolioController {
  constructor(private readonly portfolio: PortfolioService) {}

  @Get()
  getAll() {
    return this.portfolio.getAll();
  }

  @Put()
  saveAll(@Body() data: Record<string, unknown>) {
    return this.portfolio.saveAll(data);
  }
}
