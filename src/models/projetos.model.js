const { pegarBanco } = require('../config/database');

function colecao() {
  return pegarBanco().collection('projetos');
}

async function listarTodos() {
  return colecao().find().toArray();
}

async function salvar(projeto) {
  const resultado = await colecao().insertOne(projeto);
  return resultado.insertedId;
}

module.exports = { listarTodos, salvar };