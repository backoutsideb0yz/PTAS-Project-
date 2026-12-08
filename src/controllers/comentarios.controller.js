const comentariosService = require('../services/comentarios.service');
const { ErroDeValidacao } = comentariosService;

function responderErro(res, erro, mensagemPadrao) {
  if (erro instanceof ErroDeValidacao) {
    return res.status(400).json({ error: erro.message });
  }

  console.error(erro);
  return res.status(500).json({ error: mensagemPadrao });
}

const listar = async (req, res) => {
  try {
    const comentarios = await comentariosService.listar();
    return res.status(200).json(comentarios);
  } catch (erro) {
    return responderErro(res, erro, 'Erro interno ao listar os comentários.');
  }
};

const criar = async (req, res) => {
  try {
    const novoComentario = await comentariosService.criar(req.body || {});
    return res.status(201).json(novoComentario);
  } catch (erro) {
    return responderErro(res, erro, 'Erro interno ao criar o comentário.');
  }
};

module.exports = { listar, criar };