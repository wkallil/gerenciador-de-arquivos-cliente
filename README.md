# API REST - Prisma

API REST desenvolvida em Node.js, Express e Prisma ORM para gerenciamento de usuarios, clientes, arquivos dos clientes, autenticacao e recuperacao de senha.

## Funcionalidades

- Cadastro, consulta, atualizacao e exclusao de usuarios
- Login com access token e refresh token JWT
- Recuperacao de senha por codigo enviado por email
- Cadastro e gerenciamento de clientes
- Cadastro de arquivos dos clientes em memoria
- Validacao de dados com Zod
- Protecao de rotas com JWT
- Persistencia com PostgreSQL e Prisma ORM

## Tecnologias

- Node.js 24+
- TypeScript
- Express 5
- Prisma ORM 8
- PostgreSQL 18
- Zod
- JWT com JOSE
- Argon2
- Resend
- Multer
- Docker Compose

## Estrutura do projeto

```text
src/
├── index.ts                 # Inicializa o servidor na porta 3000
├── main.ts                  # Configuracao do servidor Express
├── Router.ts                # Registro das rotas
├── prisma/
│   ├── contract.prisma      # Modelo do banco de dados
│   ├── contract.json        # Contrato gerado pelo Prisma
│   └── db.ts                # Cliente Prisma
└── modules/
    ├── Auth/                # Login e refresh token
    ├── ResetPassword/       # Recuperacao de senha
    ├── User/                # Usuarios
    ├── UserClients/         # Clientes dos usuarios
    └── UserClientFiles/     # Arquivos dos clientes
```

## Requisitos

- Node.js 24 ou superior
- npm
- Docker e Docker Compose, ou PostgreSQL 15 ou superior
- Conta do Resend para envio de emails de recuperacao

## Instalacao

1. Instale as dependencias:

```bash
npm install
```

2. Copie o arquivo de exemplo das variaveis de ambiente:

```bash
copy .env.example .env
```

No Linux ou macOS, use:

```bash
cp .env.example .env
```

3. Configure o arquivo `.env`:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/api-rest-prisma"
JWT_SECRET="sua-chave-secreta"
JWT_REFRESH_SECRET="sua-chave-secreta-de-refresh"
RESEND_API_KEY="sua-chave-da-api-resend"
```

Use secrets diferentes e seguros em ambiente de producao.

## Banco de dados

### Com Docker Compose

Inicie o PostgreSQL:

```bash
docker compose up -d
```

O banco sera criado em `localhost:5432` com:

- Usuario: `postgres`
- Senha: `postgres`
- Banco: `api-rest-prisma`

### Inicialize o banco

Em um banco novo, gere os artefatos do contrato e inicialize o schema:

```bash
npx prisma contract emit
npx prisma db init
```

Sempre que o contrato em `src/prisma/contract.prisma` mudar:

```bash
npx prisma contract emit
npx prisma db update
```

Para trabalhar com migrations planejadas:

```bash
npx prisma migration plan
npx prisma db migrate
```

## Executando a API

Modo de desenvolvimento:

```bash
npm run dev
```

Build e execucao da versao compilada:

```bash
npm run build
npm start
```

A API ficara disponivel em `http://localhost:3000`.

## Endpoints

Rotas protegidas exigem o header:

```http
Authorization: Bearer <access-token>
```

### Usuarios

| Metodo | Rota | Descricao |
|---|---|---|
| `POST` | `/user` | Criar usuario |
| `GET` | `/user/:id` | Buscar usuario |
| `PATCH` | `/user/:id` | Atualizar usuario |
| `DELETE` | `/user/:id` | Excluir usuario |

### Autenticacao

| Metodo | Rota | Descricao |
|---|---|---|
| `POST` | `/auth/login` | Realizar login |
| `POST` | `/auth/refresh` | Renovar access token |

### Recuperacao de senha

| Metodo | Rota | Descricao |
|---|---|---|
| `POST` | `/reset-password/create-reset-code` | Solicitar codigo por email |
| `PATCH` | `/reset-password/new-password-validation` | Alterar senha com codigo |

### Clientes

| Metodo | Rota | Descricao |
|---|---|---|
| `POST` | `/client` | Criar cliente |
| `GET` | `/client` | Listar clientes do usuario |
| `GET` | `/client/:id` | Buscar cliente |
| `PATCH` | `/client/:id` | Atualizar cliente |
| `DELETE` | `/client/:id` | Excluir cliente |

### Arquivos dos clientes

Os uploads usam `multipart/form-data`, com o campo `file`. Formatos aceitos: PNG e JPEG, com limite de 10 MB.

| Metodo | Rota | Descricao |
|---|---|---|
| `POST` | `/clientFiles/:clientId/files` | Enviar arquivo |
| `GET` | `/clientFiles/:clientId` | Listar arquivos do cliente |
| `GET` | `/clientFiles/:clientId/files/:fileId` | Buscar arquivo |
| `PATCH` | `/clientFiles/:clientId/files/:fileId` | Atualizar arquivo |
| `DELETE` | `/clientFiles/:clientId/files/:fileId` | Excluir arquivo |

## Scripts disponiveis

| Comando | Descricao |
|---|---|
| `npm run dev` | Executa a API em modo watch |
| `npm run build` | Compila o projeto em `dist/` |
| `npm start` | Executa a versao compilada |
| `npm run lint` | Executa o ESLint |
| `npm run format` | Formata os arquivos com Prettier |
| `npm run format:check` | Verifica a formatacao |
| `npm run contract:emit` | Gera os artefatos do contrato Prisma |

## Prisma

O modelo principal esta em `src/prisma/contract.prisma`. A configuracao de conexao esta em `prisma.config.ts` e usa `DATABASE_URL`.

Comandos uteis:

```bash
npx prisma contract format
npx prisma db verify
npx prisma db schema
npx prisma studio
```
