# API de Gerenciamento de Projetos

API simples para gerenciar tarefas, usuários, projetos e comentários, feita com Node.js, Express e MongoDB.

O código utiliza CommonJS e é organizado em camadas: routes, controllers, services e models.

## Como rodar

1. Instale as dependências:

```
npm install
```

2. Crie o arquivo `.env` a partir do exemplo e preencha com os seus valores:

```
cp .env.example .env
```

O `.env.example` é só um modelo. No `.env`, use os valores reais do seu ambiente. Com o MongoDB do Docker deste projeto, fica assim:

```
MONGODB_URI=mongodb://localhost:27017
MONGODB_DB_NAME=minha_api
```

O `.env` não vai para o GitHub (está no `.gitignore`).

3. Suba o banco de dados (MongoDB no Docker):

```
npm run db:up
```

4. Inicie a API:

```
npm run dev
```

Acesse em http://localhost:3000

## Scripts

- `npm run dev`: inicia a API (reinicia ao salvar)
- `npm start`: inicia a API
- `npm run db:up`: sobe o MongoDB
- `npm run db:down`: desliga o MongoDB

## Entidades

- Tarefas
- Usuários
- Projetos
- Comentários

## Rotas

- GET /health
- GET /tarefas
- POST /tarefas
- GET /usuarios
- POST /usuarios
- GET /projetos
- POST /projetos
- GET /comentarios
- POST /comentarios

## Exemplos

### Tarefas

```
POST /tarefas
{
  "titulo": "Estudar Express",
  "descricao": "Capítulo 3",
  "concluida": false
}
```

### Usuários

```
POST /usuarios
{
  "nome": "Wilson",
  "email": "wilson@email.com"
}
```

### Projetos

```
POST /projetos
{
  "nome": "Projeto Integrador",
  "descricao": "Projeto de informática"
}
```

### Comentários

```
POST /comentarios
{
  "texto": "Muito bom o projeto"
}
```

## Regras

### Tarefas

- titulo é obrigatório (máximo 100 caracteres)
- descricao é opcional
- concluida é opcional e deve ser true ou false (padrão: false)

### Usuários

- nome é obrigatório (mínimo 3 caracteres)
- email é obrigatório e deve conter @

### Projetos

- nome é obrigatório (mínimo 3 caracteres)
- descricao é opcional

### Comentários

- texto é obrigatório

## Estrutura do projeto

```
src/
├── config/
├── controllers/
├── models/
├── routes/
├── services/
├── app.js
└── server.js
```

## Respostas

- 200: requisição realizada com sucesso
- 201: cadastro realizado com sucesso
- 400: dados inválidos
- 404: rota não encontrada
- 500: erro interno do servidor
```
