const express = require('express');
const router = express.Router();
const calificacionController = require('../controllers/calificacionController');

router.post('/', calificacionController.crearCalificacion);
router.get('/', calificacionController.listarCalificaciones);
router.delete('/:id', calificacionController.eliminarCalificacion);

module.exports = router;
