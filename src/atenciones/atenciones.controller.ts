import { Controller, Get, Param } from '@nestjs/common';
import { Atencion } from '../dto/atencion';
import { AtencionesMapper } from '../utils/atenciones-mapper';
import { AtencionesService } from './atenciones.service';

// Expone el contrato reducido; no reenvía la respuesta cruda del mock.
@Controller('atenciones')
export class AtencionesController {
    private readonly atencionesMapper = new AtencionesMapper();

    constructor(private readonly atencionesService: AtencionesService) {}

    @Get()
    async getAtenciones(): Promise<Atencion[]> {
        const atencionesApi = await this.atencionesService.getAtenciones();

        return this.atencionesMapper.toAtenciones(atencionesApi);
    }

    // Si el ID no existe, el service lanza NotFoundException y Nest responde 404.
    @Get(':id')
    async getAtencion(@Param('id') id: string): Promise<Atencion> {
        const atencionApi = await this.atencionesService.getAtencionById(id);

        return this.atencionesMapper.toAtencion(atencionApi);
    }
}
