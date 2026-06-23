import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Image } from './entities/image.entity';
import { CreateImageDto } from './dto/create-image.dto';

@Injectable()
export class ImagesService {
  constructor(
    @InjectRepository(Image)
    private readonly imageRepository: Repository<Image>,
  ) {}

  async create(createImageDto: CreateImageDto) {
    const image = this.imageRepository.create(createImageDto);

    return this.imageRepository.save(image);
  }

  async findAll() {
    return this.imageRepository.find();
  }
  async findOne(id: number) {
  return this.imageRepository.findOneBy({ id });
}

async update(id: number, updateImageDto: CreateImageDto) {
  await this.imageRepository.update(id, updateImageDto);

  return this.findOne(id);
}

async remove(id: number) {
  const image = await this.findOne(id);

  if (!image) {
    return { message: 'Imagen no encontrada' };
  }

  await this.imageRepository.delete(id);

  return { message: 'Imagen eliminada correctamente' };
}
}