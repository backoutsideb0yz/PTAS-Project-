# API de Tarefas

API simples para gerenciar tarefas, feita com Node.js, Express e MongoDB.
O código é organizado em camadas: routes, controllers, services e models.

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

Acessa em http://localhost:3000

## Scripts

- `npm run dev`: inicia a API (reinicia ao salvar)
- `npm start`: inicia a API
- `npm run db:up`: sobe o MongoDB
- `npm run db:down`: desliga o MongoDB

## Rotas

- GET /health
- GET /tarefas
- POST /tarefas

## Exemplo

```
POST /tarefas
{
  "titulo": "Estudar Express",
  "descricao": "Capítulo 3",
  "concluida": false
}
```

## Regras

- titulo é obrigatório (máximo 100 caracteres)
- descricao é opcional
- concluida é opcional e deve ser true ou false (padrão: false)

## Respostas

- 201: tarefa criada
- 400: dados inválidos
- 404: rota não encontrada