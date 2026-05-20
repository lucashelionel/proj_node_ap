# Agenda de Contatos API

API REST para gerenciar uma agenda de contatos. O projeto foi desenvolvido com Node.js, Express, TypeScript, SQLite, Sequelize e Swagger.

A aplicação permite criar, listar, buscar, atualizar e excluir contatos. Também possui filtros simples por nome e categoria, validações básicas e documentação interativa das rotas com Swagger.

## Tecnologias Utilizadas

- **Node.js**: ambiente de execução JavaScript.
- **Express**: framework para criação da API HTTP.
- **TypeScript**: adiciona tipagem estática ao JavaScript.
- **SQLite**: banco de dados local em arquivo.
- **Sequelize**: ORM usado para mapear models e executar operações no banco.
- **Swagger UI Express**: exibe a documentação interativa da API.
- **CORS**: permite requisições de diferentes origens.
- **ts-node-dev**: executa o projeto em modo desenvolvimento com recarregamento automático.

## Como Funciona

O projeto segue uma organização simples em camadas:

```text
src/
  config/
    database.ts
    swagger.ts
  controllers/
    contact.controller.ts
  errors/
    api-error.ts
  models/
    contact.model.ts
  routes/
    contact.routes.ts
  services/
    contact.service.ts
  app.ts
  server.ts
```

Responsabilidades principais:

- `server.ts`: inicia o servidor e conecta ao banco de dados.
- `app.ts`: configura o Express, middlewares, rotas, Swagger e tratamento de erros.
- `database.ts`: configura a conexão SQLite com Sequelize.
- `contact.model.ts`: define a tabela/model de contatos.
- `contact.routes.ts`: registra as rotas de contatos.
- `contact.controller.ts`: recebe as requisições HTTP e retorna as respostas.
- `contact.service.ts`: concentra regras de negócio, validações e acesso ao model.
- `api-error.ts`: define erros personalizados com status HTTP.
- `swagger.ts`: contém a documentação OpenAPI usada pelo Swagger.

## Requisitos

Antes de começar, instale:

- Node.js
- npm

Para verificar se estão instalados:

```bash
node --version
npm --version
```

No Windows, caso o PowerShell bloqueie o comando `npm`, use:

```bash
npm.cmd --version
```

## Instalação

Clone ou abra a pasta do projeto e instale as dependências:

```bash
npm install
```

Esse comando cria a pasta `node_modules` e instala todas as bibliotecas definidas no `package.json`.

## Como Rodar em Desenvolvimento

Execute:

```bash
npm run dev
```

Ou, no Windows, se necessário:

```bash
npm.cmd run dev
```

A API ficará disponível em:

```text
http://localhost:3000
```

Ao iniciar, o projeto conecta ao SQLite e cria automaticamente o arquivo `database.sqlite`, caso ele ainda não exista.

## Como Gerar Build

Para compilar o TypeScript para JavaScript:

```bash
npm run build
```

Os arquivos compilados serão gerados na pasta:

```text
dist/
```

## Como Rodar em Produção

Depois de gerar o build, execute:

```bash
npm start
```

Esse comando executa:

```bash
node dist/server.js
```

## Documentação Swagger

Com o servidor rodando, acesse:

```text
http://localhost:3000/api-docs
```

No Swagger é possível visualizar todas as rotas, schemas, exemplos de request/response e testar os endpoints diretamente pelo navegador.

## Modelo de Dados

Entidade principal: `Contact`

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| id | number | Sim | Identificador único do contato |
| name | string | Sim | Nome completo do contato |
| email | string | Não | Email do contato |
| phone | string | Sim | Telefone do contato |
| category | string | Não | Categoria do contato |
| notes | string | Não | Observações adicionais |
| createdAt | date | Sim | Data de criação |
| updatedAt | date | Sim | Data da última atualização |

## Rotas da API

Base URL:

```text
/api/contacts
```

| Método | Rota | Descrição |
| --- | --- | --- |
| POST | `/api/contacts` | Cria um novo contato |
| GET | `/api/contacts` | Lista todos os contatos |
| GET | `/api/contacts/:id` | Busca um contato por ID |
| PUT | `/api/contacts/:id` | Atualiza um contato por ID |
| DELETE | `/api/contacts/:id` | Remove um contato por ID |

## Filtros

A listagem aceita filtros opcionais por nome e categoria:

```text
GET /api/contacts?name=ana
GET /api/contacts?category=trabalho
GET /api/contacts?name=ana&category=trabalho
```

## Exemplos de Uso

### Criar contato

```http
POST /api/contacts
Content-Type: application/json
```

```json
{
  "name": "Ana Silva",
  "email": "ana@email.com",
  "phone": "11999999999",
  "category": "trabalho",
  "notes": "Contato do setor financeiro"
}
```

Resposta esperada:

```json
{
  "id": 1,
  "name": "Ana Silva",
  "email": "ana@email.com",
  "phone": "11999999999",
  "category": "trabalho",
  "notes": "Contato do setor financeiro",
  "createdAt": "2026-05-14T23:00:00.000Z",
  "updatedAt": "2026-05-14T23:00:00.000Z"
}
```

### Listar contatos

```http
GET /api/contacts
```

### Buscar contato por ID

```http
GET /api/contacts/1
```

### Atualizar contato

```http
PUT /api/contacts/1
Content-Type: application/json
```

```json
{
  "name": "Ana Souza",
  "email": "ana.souza@email.com",
  "phone": "11988888888",
  "category": "familia",
  "notes": "Contato atualizado"
}
```

### Excluir contato

```http
DELETE /api/contacts/1
```

Resposta esperada:

```text
204 No Content
```

## Validações

- `name` é obrigatório.
- `phone` é obrigatório.
- `email`, quando informado, precisa ter formato válido.
- `email` não pode ser duplicado.
- IDs inválidos retornam erro `400`.
- Contatos inexistentes retornam erro `404`.

## Códigos de Resposta

| Código | Significado |
| --- | --- |
| 200 | Requisição executada com sucesso |
| 201 | Recurso criado com sucesso |
| 204 | Recurso removido com sucesso |
| 400 | Dados inválidos |
| 404 | Recurso ou rota não encontrada |
| 500 | Erro interno do servidor |

## Scripts Disponíveis

| Script | Descrição |
| --- | --- |
| `npm run dev` | Inicia a API em modo desenvolvimento |
| `npm run build` | Compila o TypeScript para JavaScript |
| `npm start` | Executa a versão compilada em `dist/` |

## Banco de Dados

O projeto usa SQLite com Sequelize. O banco é criado no arquivo:

```text
database.sqlite
```

Esse arquivo é ignorado pelo Git porque contém dados locais da aplicação.

## Observações

- A porta padrão é `3000`.
- É possível alterar a porta usando a variável de ambiente `PORT`.
- A documentação Swagger é mantida em `src/config/swagger.ts`.
- O projeto não possui autenticação nesta versão.
