const express = require('express');
const router = express.Router();
const departamentoController = require('../controllers/departamentoController');

router.post('/', departamentoController.crearDepartamento);
router.get('/', departamentoController.listarDepartamentos);
router.delete('/:id', departamentoController.eliminarDepartamento);

module.exports = router;
