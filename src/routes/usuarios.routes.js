const { Router } = require('express');
const usuariosController = require('../controllers/usuarios.controller');

const rotas = Router();

rotas
  .route('/')
  .get(usuariosController.listar)
  .post(usuariosController.criar);

module.exports = rotas;