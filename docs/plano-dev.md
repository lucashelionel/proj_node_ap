# Plano de Desenvolvimento - API de Agenda de Contatos

## 1. Objetivo

Desenvolver uma API REST simples para gerenciar uma agenda de contatos usando Node.js, Express, TypeScript, SQLite, Sequelize e Swagger.

A API permitirá cadastrar, listar, buscar, atualizar e excluir contatos. A documentação das rotas será disponibilizada via Swagger para facilitar testes e entendimento dos endpoints.

## 2. Tecnologias

- Node.js como ambiente de execução.
- Express para criação da API HTTP.
- TypeScript para tipagem estática.
- SQLite como banco de dados local.
- Sequelize como ORM.
- Swagger para documentação interativa das rotas.
- Nodemon e ts-node-dev para desenvolvimento.

## 3. Funcionalidades

### Funcionalidades principais

- Criar um contato.
- Listar todos os contatos.
- Buscar um contato por ID.
- Atualizar dados de um contato.
- Excluir um contato.

### Funcionalidades opcionais

- Buscar contatos por nome.
- Filtrar contatos por categoria.
- Validar email e telefone.
- Impedir cadastro de email duplicado.

## 4. Modelo de Dados

Entidade: `Contact`

Campos:

| Campo | Tipo | Obrigatorio | Descricao |
| --- | --- | --- | --- |
| id | number | Sim | Identificador unico do contato |
| name | string | Sim | Nome completo do contato |
| email | string | Nao | Email do contato |
| phone | string | Sim | Telefone do contato |
| category | string | Nao | Categoria do contato, como familia, trabalho ou amigos |
| notes | string | Nao | Observacoes adicionais |
| createdAt | date | Sim | Data de criacao |
| updatedAt | date | Sim | Data da ultima atualizacao |

## 5. Estrutura Sugerida de Pastas

```text
src/
  config/
    database.ts
    swagger.ts
  controllers/
    contact.controller.ts
  models/
    contact.model.ts
  routes/
    contact.routes.ts
  services/
    contact.service.ts
  app.ts
  server.ts
docs/
  plano-desenvolvimento-agenda-contatos.md
```

## 6. Rotas da API

Base URL: `/api/contacts`

| Metodo | Rota | Descricao |
| --- | --- | --- |
| POST | `/api/contacts` | Cria um novo contato |
| GET | `/api/contacts` | Lista todos os contatos |
| GET | `/api/contacts/:id` | Busca um contato pelo ID |
| PUT | `/api/contacts/:id` | Atualiza um contato pelo ID |
| DELETE | `/api/contacts/:id` | Remove um contato pelo ID |

### Exemplos de filtros opcionais

```text
GET /api/contacts?name=ana
GET /api/contacts?category=trabalho
```

## 7. Regras de Validacao

- `name` deve ser obrigatorio.
- `phone` deve ser obrigatorio.
- `email`, quando informado, deve ter formato valido.
- `category` pode aceitar valores livres na primeira versao.
- Ao buscar, atualizar ou excluir um contato inexistente, a API deve retornar `404`.
- Em dados invalidos, a API deve retornar `400`.

## 8. Documentacao com Swagger

A documentacao devera ficar disponivel em:

```text
GET /api-docs
```

Ela deve incluir:

- Descricao geral da API.
- Schemas de entrada e saida para contatos.
- Documentacao de todas as rotas CRUD.
- Exemplos de request e response.
- Codigos de resposta principais: `200`, `201`, `400`, `404` e `500`.

## 9. Etapas de Desenvolvimento

1. Inicializar o projeto Node.js com TypeScript.
2. Instalar dependencias principais: Express, Sequelize, SQLite e Swagger.
3. Configurar scripts de desenvolvimento, build e start.
4. Criar a configuracao do banco SQLite.
5. Criar o model `Contact` com Sequelize.
6. Criar service para concentrar regras de negocio.
7. Criar controller para receber requests e retornar responses.
8. Criar rotas REST para contatos.
9. Integrar as rotas ao app Express.
10. Configurar Swagger em `/api-docs`.
11. Adicionar tratamento basico de erros.
12. Testar manualmente as rotas via Swagger, Postman ou Insomnia.

## 10. Testes Manuais Recomendados

- Criar contato com dados validos e verificar retorno `201`.
- Tentar criar contato sem nome e verificar retorno `400`.
- Tentar criar contato sem telefone e verificar retorno `400`.
- Listar contatos e verificar retorno `200`.
- Buscar contato existente por ID e verificar retorno `200`.
- Buscar contato inexistente e verificar retorno `404`.
- Atualizar contato existente e verificar dados alterados.
- Excluir contato existente e verificar retorno de sucesso.
- Verificar se contato excluido nao aparece mais na listagem.
- Abrir `/api-docs` e confirmar se todas as rotas aparecem corretamente.

## 11. Criterios de Aceite

- A API deve iniciar sem erros.
- O banco SQLite deve ser criado automaticamente, se ainda nao existir.
- Todas as rotas CRUD devem funcionar.
- As respostas devem usar JSON.
- As rotas devem retornar codigos HTTP coerentes.
- A documentacao Swagger deve estar acessivel em `/api-docs`.
- O projeto deve estar organizado em camadas simples: model, service, controller e routes.

## 12. Melhorias Futuras

- Criar testes automatizados com Jest ou Vitest.
- Adicionar paginacao na listagem.
- Adicionar ordenacao por nome ou data de criacao.
- Criar autenticação com JWT.
- Criar categorias em uma tabela separada.
- Adicionar Docker para padronizar o ambiente.
