const projetosService = require('../services/projetos.service');
const { ErroDeValidacao } = projetosService;

function responderErro(res, erro, mensagemPadrao) {
  if (erro instanceof ErroDeValidacao) {
    return res.status(400).json({ error: erro.message });
  }

  console.error(erro);
  return res.status(500).json({ error: mensagemPadrao });
}

const listar = async (req, res) => {
  try {
    const projetos = await projetosService.listar();
    return res.status(200).json(projetos);
  } catch (erro) {
    return responderErro(res, erro, 'Erro interno ao listar os projetos.');
  }
};

const criar = async (req, res) => {
  try {
    const novoProjeto = await projetosService.criar(req.body || {});
    return res.status(201).json(novoProjeto);
  } catch (erro) {
    return responderErro(res, erro, 'Erro interno ao criar o projeto.');
  }
};

module.exports = { listar, criar };