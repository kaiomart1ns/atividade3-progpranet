const Curso = require('../models/Curso');

exports.criar = async (dadosCurso) => await Curso.create(dadosCurso);
exports.listar = async () => await Curso.findAll();
exports.atualizar = async (id, dadosCurso) => await Curso.update(id, dadosCurso);
exports.deletar = async (id) => await Curso.remove(id);
