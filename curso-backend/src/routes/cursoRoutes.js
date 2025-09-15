const express = require('express');
const router = express.Router();
const CursoController = require('../controllers/cursoController');

router.get('/', async (req, res) => {
  try {
    const cursos = await CursoController.listar();
    res.json(cursos);
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao listar cursos' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const cursos = await CursoController.listar(); // pega todos
    const curso = cursos.find(c => c.id == req.params.id); // filtra pelo ID
    if (!curso) return res.status(404).json({ erro: 'Curso não encontrado' });
    res.json(curso);
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao buscar curso' });
  }
});

router.post('/', async (req, res) => {
  try {
    const novoCurso = await CursoController.criar(req.body);
    res.status(201).json(novoCurso);
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: 'Erro ao criar curso' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const cursoAtualizado = await CursoController.atualizar(req.params.id, req.body);
    res.json(cursoAtualizado);
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao atualizar curso' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const resultado = await CursoController.deletar(req.params.id);
    res.json(resultado);
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao deletar curso' });
  }
});

module.exports = router;
