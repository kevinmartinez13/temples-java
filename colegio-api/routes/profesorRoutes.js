const express = require('express');
const router = express.Router();
const profesorController = require('../controllers/profesorController');

router.post('/', profesorController.crearProfesor);
router.get('/', profesorController.listarProfesores);
router.delete('/:id', profesorController.eliminarProfesor);

module.exports = router;
