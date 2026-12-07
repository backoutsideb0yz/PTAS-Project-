const { Router } = require('express');
const tarefasController = require('../controllers/tarefas.controller');

const rotas = Router();

rotas
  .route('/')
  .get(tarefasController.listar)
  .post(tarefasController.criar);

module.exports = rotas;