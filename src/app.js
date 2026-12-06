import express from 'express';
import tarefasRoutes from './routes/tarefas.routes.js';

const app = express();

app.use(express.json());

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.use('/tarefas', tarefasRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Rota não encontrada.' });
});

export default app;