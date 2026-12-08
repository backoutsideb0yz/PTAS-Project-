const { Router } = require('express');
const projetosController = require('../controllers/projetos.controller');

const rotas = Router();

rotas
  .route('/')
  .get(projetosController.listar)
  .post(projetosController.criar);

module.exports = rotas;