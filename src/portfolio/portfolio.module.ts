import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PortfolioController } from './portfolio.controller.js';
import { PortfolioContentEntity } from './portfolio.entity.js';
import { PortfolioService } from './portfolio.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([PortfolioContentEntity])],
  controllers: [PortfolioController],
  providers: [PortfolioService],
})
export class PortfolioModule {}
