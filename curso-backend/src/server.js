const express = require('express');
const app = express();
const cursosRouter = require('./routes/cursoRoutes');

app.use(express.json());

app.use('/cursos', cursosRouter);

app.listen(4000, () => {
  console.log('Servidor rodando na porta 4000');
});
