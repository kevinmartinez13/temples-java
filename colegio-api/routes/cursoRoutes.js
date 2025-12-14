const express = require('express');
const router = express.Router();
const cursoController = require('../controllers/cursoController');

router.post('/', cursoController.crearCurso);
router.get('/', cursoController.listarCursos);
router.delete('/:id', cursoController.eliminarCurso);

module.exports = router;

