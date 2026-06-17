export const openApiSpec = {
  openapi: '3.0.3',
  info: {
    title: 'CRUD de Personas - Laboratorio',
    version: '1.0.0',
    description: 'API REST para gestionar personas almacenadas en MySQL.'
  },
  servers: [
    { url: 'http://localhost:3000', description: 'Servidor local' }
  ],
  paths: {
    '/api/personas': {
      get: {
        summary: 'Listar personas',
        parameters: [
          {
            name: 'ciudad',
            in: 'query',
            schema: { type: 'string' },
            description: 'Filtrar por ciudad'
          }
        ],
        responses: {
          200: { description: 'Lista de personas' }
        }
      },
      post: {
        summary: 'Crear una persona',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/PersonaInput' }
            }
          }
        },
        responses: {
          201: { description: 'Persona creada' },
          400: { description: 'Datos inválidos' },
          409: { description: 'Cédula duplicada' }
        }
      }
    },
    '/api/personas/{cedula}': {
      get: {
        summary: 'Obtener persona por cédula',
        parameters: [{ name: 'cedula', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          200: { description: 'Persona encontrada' },
          404: { description: 'No encontrada' }
        }
      },
      patch: {
        summary: 'Actualizar parcialmente una persona',
        parameters: [{ name: 'cedula', in: 'path', required: true, schema: { type: 'string' } }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/PersonaUpdate' }
            }
          }
        },
        responses: {
          200: { description: 'Persona actualizada' },
          404: { description: 'No encontrada' }
        }
      },
      delete: {
        summary: 'Eliminar una persona',
        parameters: [{ name: 'cedula', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          204: { description: 'Eliminada' },
          404: { description: 'No encontrada' }
        }
      }
    }
  },
  components: {
    schemas: {
      PersonaInput: {
        type: 'object',
        required: ['cedula', 'apellidos', 'nombres', 'fechaNacimiento', 'direccion', 'ciudad'],
        properties: {
          cedula: { type: 'string', example: '0912345678' },
          apellidos: { type: 'string', example: 'Díaz Ayala' },
          nombres: { type: 'string', example: 'Joffre Omar' },
          fechaNacimiento: { type: 'string', format: 'date', example: '1985-04-12' },
          direccion: { type: 'string', example: 'Av. Principal 123' },
          ciudad: { type: 'string', example: 'Guayaquil' }
        }
      },
      PersonaUpdate: {
        type: 'object',
        properties: {
          apellidos: { type: 'string' },
          nombres: { type: 'string' },
          fechaNacimiento: { type: 'string', format: 'date' },
          direccion: { type: 'string' },
          ciudad: { type: 'string' }
        }
      }
    }
  }
};