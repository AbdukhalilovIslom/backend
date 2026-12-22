import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ExperienceEntity } from './experience.entity.js';

@Injectable()
export class ExperiencesService {
  constructor(
    @InjectRepository(ExperienceEntity)
    private readonly experiencesRepository: Repository<ExperienceEntity>,
  ) {}

  findAll(): Promise<ExperienceEntity[]> {
    return this.experiencesRepository.find({ order: { id: 'ASC' } });
  }
}
