import 'dotenv/config';
import app from './app.js';
import { iniciarConexao, fecharConexao } from './config/database.js';

const PORT = process.env.PORT || 3000;

try {
  await iniciarConexao();
} catch (erro) {
  console.error(erro.message);
  process.exit(1);
}

const servidor = app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});

async function encerrar() {
  servidor.close();
  await fecharConexao();
  process.exit(0);
}

process.on('SIGINT', encerrar);
process.on('SIGTERM', encerrar);