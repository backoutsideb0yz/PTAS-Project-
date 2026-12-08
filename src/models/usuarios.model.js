const { pegarBanco } = require('../config/database');

function colecao() {
  return pegarBanco().collection('usuarios');
}

async function listarTodos() {
  return colecao().find().toArray();
}

async function salvar(usuario) {
  const resultado = await colecao().insertOne(usuario);
  return resultado.insertedId;
}

module.exports = { listarTodos, salvar };