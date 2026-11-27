import { AtencionApi } from '../dto/atencion-api';
import { AtencionesMapper } from './atenciones-mapper';

const atencionApi: AtencionApi = {
    id: 'AT-101',
    pacienteRut: '19876543-2',
    pacienteNombre: 'Constanza',
    pacienteApellido: 'Valenzuela',
    medicoNombre: 'Roberto',
    medicoApellido: 'Munoz',
    especialidad: 'CARDIOLOGIA',
    fechaHora: '2026-12-01T09:30:00Z',
    prevision: 'FONASA',
    valorConsulta: 45000,
    estado: 'CONFIRMADA',
    boxAtencion: 'Box 304 - Piso 3',
    observacionesInternas: 'Paciente con antecedentes de hipertensión arterial',
    sucursal: 'Clínica Viña del Mar',
    codigoArancelario: 'CARD-01-FON',
};

function crearAtencionApi(overrides: Partial<AtencionApi> = {}): AtencionApi {
    return Object.assign(new AtencionApi(), atencionApi, overrides);
}

describe('AtencionesMapper', () => {
    let mapper: AtencionesMapper;

    beforeEach(() => {
        mapper = new AtencionesMapper();
    });

    it('formatea el nombre del paciente con inicial y apellido', () => {
        const atencion = mapper.toAtencion(atencionApi);

        expect(atencion.paciente).toBe('C. Valenzuela');
    });

    it('formatea el nombre del medico con inicial y apellido', () => {
        const atencion = mapper.toAtencion(atencionApi);

        expect(atencion.medico).toBe('R. Munoz');
    });

    it('normaliza la especialidad a minusculas', () => {
        const atencion = mapper.toAtencion(atencionApi);

        expect(atencion.especialidad).toBe('cardiologia');
    });

    it.each([
        ['FONASA', 45000, 9000],
        ['ISAPRE', 60000, 18000],
        ['PARTICULAR', 50000, 50000],
    ])('calcula el copago para %s', (prevision, valorConsulta, esperado) => {
        const atencion = mapper.toAtencion(
            crearAtencionApi({ prevision, valorConsulta }),
        );

        expect(atencion.copago).toBe(esperado);
    });

    it('no expone campos sensibles ni el valor total de la consulta', () => {
        const atencion = mapper.toAtencion(atencionApi);

        expect(atencion).not.toHaveProperty('pacienteRut');
        expect(atencion).not.toHaveProperty('boxAtencion');
        expect(atencion).not.toHaveProperty('observacionesInternas');
        expect(atencion).not.toHaveProperty('sucursal');
        expect(atencion).not.toHaveProperty('codigoArancelario');
        expect(atencion).not.toHaveProperty('valorConsulta');
    });

    it('mapea una coleccion de atenciones', () => {
        const atenciones = mapper.toAtenciones([
            atencionApi,
            crearAtencionApi({
                id: 'AT-102',
                pacienteNombre: 'Diego',
                pacienteApellido: 'Martinez',
                prevision: 'ISAPRE',
                valorConsulta: 60000,
            }),
        ]);

        expect(atenciones).toHaveLength(2);
        expect(atenciones[1].paciente).toBe('D. Martinez');
        expect(atenciones[1].copago).toBe(18000);
    });
});
