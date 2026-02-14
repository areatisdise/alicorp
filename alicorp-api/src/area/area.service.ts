import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../generated/prisma/prisma.service';
import { CreateAreaDto } from './dto/create-area.dto';
import { UpdateAreaDto } from './dto/update-area.dto';

@Injectable()
export class AreasService {
  constructor(private prisma: PrismaService) {}

  async create(createAreaDto: CreateAreaDto) {
    return this.prisma.area.create({
      data: createAreaDto,
      include: {
        SubArea: true,
      },
    });
  }

  async findAll() {
    return this.prisma.area.findMany({
      where: { estado: true },
      include: {
        SubArea: {
          include: {
            Proceso: {
              include: {
                Equipo: true,
              },
            },
          },
        },
      },
    });
  }

  async findOne(id: number) {
    const area = await this.prisma.area.findUnique({
      where: { id },
      include: {
        SubArea: {
          include: {
            Proceso: {
              include: {
                Equipo: true,
              },
            },
          },
        },
      },
    });

    if (!area) {
      throw new NotFoundException(`Area with ID ${id} not found`);
    }

    return area;
  }

  async update(id: number, updateAreaDto: UpdateAreaDto) {
    await this.findOne(id);
    return this.prisma.area.update({
      where: { id },
      data: updateAreaDto,
      include: {
        SubArea: true,
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.area.delete({
      where: { id },
    });
  }
}