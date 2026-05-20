import { SwaggerUiOptions } from 'swagger-ui-express';

export const swaggerOptions: SwaggerUiOptions = {
  customSiteTitle: 'Agenda de Contatos API',
};

export const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'Agenda de Contatos API',
    version: '1.0.0',
    description: 'API REST para gerenciar uma agenda de contatos.',
  },
  servers: [
    {
      url: 'http://localhost:3000',
      description: 'Servidor local',
    },
  ],
  tags: [
    {
      name: 'Contacts',
      description: 'Gerenciamento de contatos',
    },
  ],
  paths: {
    '/api/contacts': {
      post: {
        tags: ['Contacts'],
        summary: 'Cria um novo contato',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/ContactInput',
              },
              example: {
                name: 'Ana Silva',
                email: 'ana@email.com',
                phone: '11999999999',
                category: 'trabalho',
                notes: 'Contato do setor financeiro',
              },
            },
          },
        },
        responses: {
          '201': {
            description: 'Contato criado com sucesso',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Contact',
                },
              },
            },
          },
          '400': {
            description: 'Dados invalidos',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Error',
                },
              },
            },
          },
          '500': {
            description: 'Erro interno',
          },
        },
      },
      get: {
        tags: ['Contacts'],
        summary: 'Lista contatos',
        parameters: [
          {
            in: 'query',
            name: 'name',
            schema: {
              type: 'string',
            },
            required: false,
            description: 'Filtra contatos por nome',
          },
          {
            in: 'query',
            name: 'category',
            schema: {
              type: 'string',
            },
            required: false,
            description: 'Filtra contatos por categoria',
          },
        ],
        responses: {
          '200': {
            description: 'Lista de contatos',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: {
                    $ref: '#/components/schemas/Contact',
                  },
                },
              },
            },
          },
          '500': {
            description: 'Erro interno',
          },
        },
      },
    },
    '/api/contacts/{id}': {
      get: {
        tags: ['Contacts'],
        summary: 'Busca um contato por ID',
        parameters: [
          {
            $ref: '#/components/parameters/ContactId',
          },
        ],
        responses: {
          '200': {
            description: 'Contato encontrado',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Contact',
                },
              },
            },
          },
          '400': {
            description: 'ID invalido',
          },
          '404': {
            description: 'Contato nao encontrado',
          },
          '500': {
            description: 'Erro interno',
          },
        },
      },
      put: {
        tags: ['Contacts'],
        summary: 'Atualiza um contato por ID',
        parameters: [
          {
            $ref: '#/components/parameters/ContactId',
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/ContactInput',
              },
              example: {
                name: 'Ana Souza',
                email: 'ana.souza@email.com',
                phone: '11988888888',
                category: 'familia',
                notes: 'Atualizado pelo Swagger',
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Contato atualizado',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Contact',
                },
              },
            },
          },
          '400': {
            description: 'Dados invalidos',
          },
          '404': {
            description: 'Contato nao encontrado',
          },
          '500': {
            description: 'Erro interno',
          },
        },
      },
      delete: {
        tags: ['Contacts'],
        summary: 'Remove um contato por ID',
        parameters: [
          {
            $ref: '#/components/parameters/ContactId',
          },
        ],
        responses: {
          '204': {
            description: 'Contato removido',
          },
          '400': {
            description: 'ID invalido',
          },
          '404': {
            description: 'Contato nao encontrado',
          },
          '500': {
            description: 'Erro interno',
          },
        },
      },
    },
  },
  components: {
    parameters: {
      ContactId: {
        in: 'path',
        name: 'id',
        required: true,
        schema: {
          type: 'integer',
          minimum: 1,
        },
        description: 'ID do contato',
      },
    },
    schemas: {
      ContactInput: {
        type: 'object',
        required: ['name', 'phone'],
        properties: {
          name: {
            type: 'string',
            example: 'Ana Silva',
          },
          email: {
            type: 'string',
            nullable: true,
            example: 'ana@email.com',
          },
          phone: {
            type: 'string',
            example: '11999999999',
          },
          category: {
            type: 'string',
            nullable: true,
            example: 'trabalho',
          },
          notes: {
            type: 'string',
            nullable: true,
            example: 'Contato do setor financeiro',
          },
        },
      },
      Contact: {
        allOf: [
          {
            $ref: '#/components/schemas/ContactInput',
          },
          {
            type: 'object',
            properties: {
              id: {
                type: 'integer',
                example: 1,
              },
              createdAt: {
                type: 'string',
                format: 'date-time',
              },
              updatedAt: {
                type: 'string',
                format: 'date-time',
              },
            },
          },
        ],
      },
      Error: {
        type: 'object',
        properties: {
          message: {
            type: 'string',
            example: 'O campo name e obrigatorio.',
          },
        },
      },
    },
  },
};
