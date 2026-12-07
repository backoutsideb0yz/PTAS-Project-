import { ObjectId } from 'mongodb';
import { pegarBanco } from '../config/database.js';

function colecao() {
  return pegarBanco().collection('tarefas');
}

export async function listarTodas() {
  return colecao().find().toArray();
}

export async function salvar(tarefa) {
  const resultado = await colecao().insertOne(tarefa);
  return resultado.insertedId;
}

export async function encontrarPorId(id) {
  if (!ObjectId.isValid(id)) return null;
  return colecao().findOne({ _id: new ObjectId(id) });
}