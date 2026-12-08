const { pegarBanco } = require('../config/database');

function colecao() {
  return pegarBanco().collection('comentarios');
}

async function listarTodos() {
  return colecao().find().toArray();
}

async function salvar(comentario) {
  const resultado = await colecao().insertOne(comentario);
  return resultado.insertedId;
}

module.exports = { listarTodos, salvar };