const express = require('express');
const router = express.Router();
const matriculaController = require('../controllers/matriculaController');

router.post('/', matriculaController.crearMatricula);
router.get('/', matriculaController.listarMatriculas);
router.delete('/:id', matriculaController.eliminarMatricula);

module.exports = router;
