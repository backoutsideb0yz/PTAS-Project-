const { Router } = require('express');
const comentariosController = require('../controllers/comentarios.controller');

const rotas = Router();

rotas
  .route('/')
  .get(comentariosController.listar)
  .post(comentariosController.criar);

module.exports = rotas;