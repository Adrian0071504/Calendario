const express = require('express');
const router = express.Router();
const notaController = require('../controllers/notaController');
const { proteger } = require('../middlewares/auth');

router.get('/calendario', proteger, notaController.listar);
router.get('/notas/nueva', proteger, notaController.crearForm);
router.post('/notas', proteger, notaController.crear);
router.get('/notas/:id/editar', proteger, notaController.editarForm);
router.post('/notas/:id', proteger, notaController.actualizar);
router.post('/notas/:id/borrar', proteger, notaController.eliminar);

module.exports = router;