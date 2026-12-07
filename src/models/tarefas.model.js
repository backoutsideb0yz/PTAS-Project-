const { ObjectId } = require('mongodb');
const { pegarBanco } = require('../config/database');

function colecao() {
  return pegarBanco().collection('tarefas');
}

async function listarTodas() {
  return colecao().find().toArray();
}

async function salvar(tarefa) {
  const resultado = await colecao().insertOne(tarefa);
  return resultado.insertedId;
}

async function encontrarPorId(id) {
  if (!ObjectId.isValid(id)) return null;
  return colecao().findOne({ _id: new ObjectId(id) });
}

module.exports = { listarTodas, salvar, encontrarPorId };