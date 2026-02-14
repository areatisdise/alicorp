import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../generated/prisma/prisma.service';
import { CreateSubAreaDto } from './dto/create-subarea.dto';
import { UpdateSubAreaDto } from './dto/update-subarea.dto';

@Injectable()
export class SubareaService {
  constructor(private prisma: PrismaService) {}

  async create(createSubAreaDto: CreateSubAreaDto) {
    // Verificar que el área exista
    const area = await this.prisma.area.findUnique({
      where: { id: createSubAreaDto.areaId }
    });

    if (!area) {
      throw new NotFoundException(`Area with ID ${createSubAreaDto.areaId} not found`);
    }

    return this.prisma.subArea.create({
      data: createSubAreaDto,
      include: {
        Area: true,
        Proceso: true
      }
    });
  }

  async findAll() {
    return this.prisma.subArea.findMany({
      include: {
        Area: true,
        Proceso: {
          include: {
            Equipo: true
          }
        }
      }
    });
  }

  async findOne(id: number) {
    const subArea = await this.prisma.subArea.findUnique({
      where: { id },
      include: {
        Area: true,
        Proceso: {
          include: {
            Equipo: true
          }
        }
      }
    });

    if (!subArea) {
      throw new NotFoundException(`SubArea with ID ${id} not found`);
    }

    return subArea;
  }

  async findByArea(areaId: number) {
    return this.prisma.subArea.findMany({
      where: { areaId },
      include: {
        Proceso: true
      }
    });
  }

  async update(id: number, updateSubAreaDto: UpdateSubAreaDto) {
    await this.findOne(id);
    return this.prisma.subArea.update({
      where: { id },
      data: updateSubAreaDto,
      include: {
        Area: true,
        Proceso: true
      }
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.subArea.delete({
      where: { id }
    });
  }
}
