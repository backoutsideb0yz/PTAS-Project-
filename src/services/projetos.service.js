const projetosModel = require('../models/projetos.model');

class ErroDeValidacao extends Error {
  constructor(mensagem) {
    super(mensagem);
    this.name = 'ErroDeValidacao';
  }
}

function formatar(projeto) {
  const { _id, ...resto } = projeto;
  return { id: _id.toString(), ...resto };
}

async function listar() {
  const projetos = await projetosModel.listarTodos();
  return projetos.map(formatar);
}

async function criar({ nome, descricao } = {}) {
  if (typeof nome !== 'string' || nome.trim().length < 3) {
    throw new ErroDeValidacao('O nome deve ter ao menos 3 caracteres.');
  }

  const novoProjeto = {
    nome: nome.trim(),
    descricao: typeof descricao === 'string' ? descricao.trim() : ''
  };

  const id = await projetosModel.salvar(novoProjeto);
  return formatar({ _id: id, ...novoProjeto });
}

module.exports = { ErroDeValidacao, listar, criar };