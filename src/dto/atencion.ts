// Contrato reducido expuesto al frontend, sin datos sensibles ni valor total.
export class Atencion {
    id: string;
    paciente: string;
    medico: string;
    especialidad: string;
    fechaHora: string;
    prevision: string;
    estado: string;
    copago: number;
}
