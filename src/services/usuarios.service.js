const usuariosModel = require('../models/usuarios.model');

class ErroDeValidacao extends Error {
  constructor(mensagem) {
    super(mensagem);
    this.name = 'ErroDeValidacao';
  }
}

function formatar(usuario) {
  const { _id, ...resto } = usuario;
  return { id: _id.toString(), ...resto };
}

async function listar() {
  const usuarios = await usuariosModel.listarTodos();
  return usuarios.map(formatar);
}

async function criar({ nome, email } = {}) {
  if (typeof nome !== 'string' || nome.trim().length < 3) {
    throw new ErroDeValidacao('O nome deve ter ao menos 3 caracteres.');
  }
  if (typeof email !== 'string' || !email.includes('@')) {
    throw new ErroDeValidacao('Informe um e-mail válido.');
  }

  const novoUsuario = { nome: nome.trim(), email: email.trim() };
  const id = await usuariosModel.salvar(novoUsuario);
  return formatar({ _id: id, ...novoUsuario });
}

module.exports = { ErroDeValidacao, listar, criar };