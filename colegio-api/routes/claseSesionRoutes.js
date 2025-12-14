const express = require('express');
const router = express.Router();
const claseSesionController = require('../controllers/claseSesionController');

router.post('/', claseSesionController.crearClase);
router.get('/', claseSesionController.listarClases);
router.delete('/:id', claseSesionController.eliminarClase);

module.exports = router;
