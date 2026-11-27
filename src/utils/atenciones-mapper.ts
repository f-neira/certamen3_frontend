import { AtencionApi } from '../dto/atencion-api';
import { Atencion } from '../dto/atencion';

// Adapta el contrato externo al contrato del BFF y aplica las reglas de negocio.
export class AtencionesMapper {
    toAtencion(atencionApi: AtencionApi): Atencion {
        const atencion = new Atencion();

        atencion.id = atencionApi.id;
        atencion.paciente = this.formatearNombre(
            atencionApi.pacienteNombre,
            atencionApi.pacienteApellido,
        );
        atencion.medico = this.formatearNombre(
            atencionApi.medicoNombre,
            atencionApi.medicoApellido,
        );
        atencion.especialidad = atencionApi.especialidad.toLowerCase();
        atencion.fechaHora = atencionApi.fechaHora;
        atencion.prevision = atencionApi.prevision;
        atencion.estado = atencionApi.estado;
        atencion.copago = this.calcularCopago(
            atencionApi.prevision,
            atencionApi.valorConsulta,
        );

        return atencion;
    }

    toAtenciones(atencionesApi: AtencionApi[]): Atencion[] {
        return atencionesApi.map((atencionApi) => this.toAtencion(atencionApi));
    }

    // Convierte nombre y apellido al formato "C. Valenzuela".
    private formatearNombre(nombre: string, apellido: string): string {
        const inicial = nombre?.trim().charAt(0).toUpperCase() ?? '';
        const apellidoLimpio = apellido?.trim() ?? '';

        return inicial ? `${inicial}. ${apellidoLimpio}` : apellidoLimpio;
    }

    // Calcula el copago: FONASA 20 %, ISAPRE 30 % y PARTICULAR 100 %.
    private calcularCopago(prevision: string, valorConsulta: number): number {
        switch (prevision?.toUpperCase()) {
            case 'FONASA':
                return Math.round(valorConsulta * 0.2);
            case 'ISAPRE':
                return Math.round(valorConsulta * 0.3);
            case 'PARTICULAR':
                return Math.round(valorConsulta);
            default:
                return Math.round(valorConsulta);
        }
    }
}
