const usuariosService = require('../services/usuarios.service');
const { ErroDeValidacao } = usuariosService;

function responderErro(res, erro, mensagemPadrao) {
  if (erro instanceof ErroDeValidacao) {
    return res.status(400).json({ error: erro.message });
  }
  console.error(erro);
  return res.status(500).json({ error: mensagemPadrao });
}

const listar = async (req, res) => {
  try {
    const usuarios = await usuariosService.listar();
    return res.status(200).json(usuarios);
  } catch (erro) {
    return responderErro(res, erro, 'Erro interno ao listar os usuários.');
  }
};

const criar = async (req, res) => {
  try {
    const novoUsuario = await usuariosService.criar(req.body || {});
    return res.status(201).json(novoUsuario);
  } catch (erro) {
    return responderErro(res, erro, 'Erro interno ao criar o usuário.');
  }
};

module.exports = { listar, criar };