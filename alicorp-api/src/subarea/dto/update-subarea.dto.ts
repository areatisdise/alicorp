import { PartialType } from '@nestjs/mapped-types';
import { CreateSubAreaDto } from './create-subarea.dto';

export class UpdateSubAreaDto extends PartialType(CreateSubAreaDto) {}