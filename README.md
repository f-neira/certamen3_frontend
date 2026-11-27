# Certamen 3 - BFF Atenciones (Fernando Neira)

BFF desarrollado con NestJS y TypeScript para el Certamen 3 de SansanSalud.

El BFF consume la API simulada en Mockoon y transforma el contrato extenso de
atenciones en un contrato reducido para el cliente, sin exponer datos internos
ni el valor total de la consulta.

## Requisitos

- Node.js 22 o superior
- npm
- Mockoon

> Con NestJS 12 se recomienda Node 24.15+ o 22.22.3+.

## Mockoon

1. Abrir Mockoon.
2. Importar el archivo `mockoon-sansansalud.json` de la raíz del repositorio.
3. Iniciar el entorno en el puerto `3001`.

El entorno expone:

- `GET http://localhost:3001/api/atenciones`
- `GET http://localhost:3001/api/atenciones/:id`

## Ejecutar el BFF

```bash
npm install
npm run start:dev
```

El BFF queda disponible en `http://localhost:3000`.

La URL del mock se puede cambiar con la variable de entorno `MOCK_API_URL`.
Por defecto se usa `http://localhost:3001/api`.

## Endpoints

### Listado

```http
GET http://localhost:3000/atenciones
```

Respuesta `200 OK`:

```json
[
  {
    "id": "AT-101",
    "paciente": "C. Valenzuela",
    "medico": "R. Munoz",
    "especialidad": "cardiologia",
    "fechaHora": "2026-12-01T09:30:00Z",
    "prevision": "FONASA",
    "estado": "CONFIRMADA",
    "copago": 9000
  }
]
```

### Detalle

```http
GET http://localhost:3000/atenciones/AT-101
```

Si el ID existe, responde `200 OK` con el objeto transformado. Si no existe,
responde `404 Not Found`:

```json
{
  "message": "Atención médica no encontrada",
  "error": "Not Found",
  "statusCode": 404
}
```

Si Mockoon está caído o responde con error, el BFF responde `500 Internal
Server Error` con un mensaje controlado.

## Transformaciones

- `pacienteNombre` + `pacienteApellido` → `paciente` con formato `C. Valenzuela`.
- `medicoNombre` + `medicoApellido` → `medico` con formato `R. Munoz`.
- `especialidad` en mayúsculas → minúsculas.
- `valorConsulta` → `copago`:
  - FONASA: 20%
  - ISAPRE: 30%
  - PARTICULAR: 100%

No se exponen `pacienteRut`, `boxAtencion`, `observacionesInternas`, `sucursal`,
`codigoArancelario` ni `valorConsulta`.

## Tests

```bash
npm test
```

## Estructura

```text
src/
├── main.ts
├── app.module.ts
├── atenciones/
│   ├── atenciones.module.ts
│   ├── atenciones.controller.ts
│   └── atenciones.service.ts
├── dto/
│   ├── atencion-api.ts
│   └── atencion.ts
└── utils/
    ├── atenciones-mapper.ts
    └── atenciones-mapper.spec.ts
```
