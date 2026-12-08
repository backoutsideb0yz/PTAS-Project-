const comentariosModel = require('../models/comentarios.model');

class ErroDeValidacao extends Error {
  constructor(mensagem) {
    super(mensagem);
    this.name = 'ErroDeValidacao';
  }
}

function formatar(comentario) {
  const { _id, ...resto } = comentario;
  return { id: _id.toString(), ...resto };
}

async function listar() {
  const comentarios = await comentariosModel.listarTodos();
  return comentarios.map(formatar);
}

async function criar({ texto } = {}) {
  if (typeof texto !== 'string' || !texto.trim()) {
    throw new ErroDeValidacao('O texto é obrigatório.');
  }

  const novoComentario = { texto: texto.trim() };
  const id = await comentariosModel.salvar(novoComentario);
  return formatar({ _id: id, ...novoComentario });
}

module.exports = { ErroDeValidacao, listar, criar };