import {
    Injectable,
    InternalServerErrorException,
    Logger,
    NotFoundException,
} from '@nestjs/common';
import axios from 'axios';
import { AtencionApi } from '../dto/atencion-api';

@Injectable()
export class AtencionesService {
    private readonly logger = new Logger(AtencionesService.name);
    private readonly baseUrl =
        process.env.MOCK_API_URL ?? 'http://localhost:3001/api';

    async getAtenciones(): Promise<AtencionApi[]> {
        try {
            const response = await axios.get<AtencionApi[]>(
                `${this.baseUrl}/atenciones`,
                { timeout: 5000 },
            );

            return response.data;
        } catch (error) {
            this.logger.error(
                'No se pudo obtener el listado de atenciones',
                error instanceof Error ? error.stack : undefined,
            );
            // Si el mock falla, se responde 500 controlado y no una lista vacía.
            throw new InternalServerErrorException(
                'No se pudo obtener el listado de atenciones',
            );
        }
    }

    async getAtencionById(id: string): Promise<AtencionApi> {
        try {
            const response = await axios.get<AtencionApi>(
                `${this.baseUrl}/atenciones/${encodeURIComponent(id)}`,
                { timeout: 5000 },
            );

            return response.data;
        } catch (error) {
            // Mockoon responde 404 cuando el ID no existe; se traduce a NotFoundException.
            if (axios.isAxiosError(error) && error.response?.status === 404) {
                throw new NotFoundException('Atención médica no encontrada');
            }

            this.logger.error(
                `No se pudo obtener la atención ${id}`,
                error instanceof Error ? error.stack : undefined,
            );
            // Mock caído, timeout o error 500: respuesta 500 sin exponer la traza.
            throw new InternalServerErrorException(
                'No se pudo obtener la atención',
            );
        }
    }
}
