import { Module } from '@nestjs/common';
import { AreasController } from './area.controller';
import { AreasService } from './area.service';

@Module({
  controllers: [AreasController],
  providers: [AreasService]
})
export class AreasModule {}
