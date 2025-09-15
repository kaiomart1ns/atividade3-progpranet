const mysql = require('mysql2/promise');
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'curso_db'
};

async function create(curso) {
  const conn = await mysql.createConnection(dbConfig);
  const [resultado] = await conn.execute(
    `INSERT INTO cursos 
    (titulo, inicio, duracao, preco, nivel, instrutor, vagas, descricao) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [curso.titulo, curso.inicio, curso.duracao, curso.preco, curso.nivel, curso.instrutor, curso.vagas, curso.descricao]
  );
  await conn.end();
  return { id: resultado.insertId, ...curso };
}

async function findAll() {
  const conn = await mysql.createConnection(dbConfig);
  const [rows] = await conn.execute('SELECT * FROM cursos');
  await conn.end();
  return rows;
}

async function update(id, curso) {
  const conn = await mysql.createConnection(dbConfig);
  await conn.execute(
    `UPDATE cursos SET 
      titulo = ?, inicio = ?, duracao = ?, preco = ?, nivel = ?, instrutor = ?, vagas = ?, descricao = ?
     WHERE id = ?`,
    [curso.titulo, curso.inicio, curso.duracao, curso.preco, curso.nivel, curso.instrutor, curso.vagas, curso.descricao, id]
  );
  await conn.end();
  return { id, ...curso };
}

async function remove(id) {
  const conn = await mysql.createConnection(dbConfig);
  await conn.execute('DELETE FROM cursos WHERE id = ?', [id]);
  await conn.end();
  return { mensagem: 'Curso removido com sucesso' };
}

module.exports = { create, findAll, update, remove };
