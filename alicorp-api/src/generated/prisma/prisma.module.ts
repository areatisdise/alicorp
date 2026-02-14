import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global() // Opcional, para que se pueda usar en todos los módulos sin importarlo explícitamente
@Module({
  providers: [PrismaService],
  exports: [PrismaService], // Muy importante: exportar para que otros módulos lo puedan usar
})
export class PrismaModule {}
