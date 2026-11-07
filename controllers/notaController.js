const db = require('../config/database');

const selectNotasByUser = db.prepare('SELECT * FROM notas WHERE user_id = ?');
const selectAllNotas = db.prepare('SELECT * FROM notas');
const selectNotaById = db.prepare('SELECT * FROM notas WHERE id = ?');
const insertNota = db.prepare('INSERT INTO notas (fecha, texto, user_id) VALUES (?, ?, ?)');
const updateNota = db.prepare('UPDATE notas SET fecha = ?, texto = ? WHERE id = ?');
const deleteNota = db.prepare('DELETE FROM notas WHERE id = ?');

exports.listar = (req, res) => {
  const notas = req.user.role === 'admin'
    ? selectAllNotas.all()
    : selectNotasByUser.all(req.user.id);
  res.render('notas/calendario', { notas });
};

exports.crearForm = (req, res) => {
  res.render('notas/form', { nota: null, fecha: req.query.fecha || '' });
};

exports.crear = (req, res) => {
  const { fecha, texto } = req.body;
  insertNota.run(fecha, texto, req.user.id);
  res.redirect('/calendario');
};

exports.editarForm = (req, res) => {
  const nota = selectNotaById.get(req.params.id);
  if (!nota) return res.send('Nota no encontrada');
  if (nota.user_id !== req.user.id && req.user.role !== 'admin') {
    return res.send('No autorizado');
  }
  res.render('notas/form', { nota });
};

exports.actualizar = (req, res) => {
  const { fecha, texto } = req.body;
  updateNota.run(fecha, texto, req.params.id);
  res.redirect('/calendario');
};

exports.eliminar = (req, res) => {
  const nota = selectNotaById.get(req.params.id);
  if (!nota) return res.send('Nota no encontrada');
  if (nota.user_id !== req.user.id && req.user.role !== 'admin') {
    return res.send('No autorizado');
  }
  deleteNota.run(req.params.id);
  res.redirect('/calendario');
};