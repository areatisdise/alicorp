import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AreasModule } from './area/area.module';
import { PrismaModule } from './generated/prisma/prisma.module'; // Importamos el módulo de Prisma
import { ConfigModule } from '@nestjs/config';
import { SubareaController } from './subarea/subarea.controller';
import { SubareaService } from './subarea/subarea.service';
import { ProcesoController } from './proceso/proceso.controller';
import { ProcesoService } from './proceso/proceso.service';
import { EquipoController } from './equipo/equipo.controller';
import { EquipoService } from './equipo/equipo.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule, 
    AreasModule,
    ],
  controllers: [AppController, SubareaController, ProcesoController, EquipoController],
  providers: [AppService, SubareaService, ProcesoService, EquipoService],
})
export class AppModule {}
