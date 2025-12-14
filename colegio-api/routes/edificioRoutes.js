const express = require('express');
const router = express.Router();
const edificioController = require('../controllers/edificioController');

router.post('/', edificioController.crearEdificio);
router.get('/', edificioController.listarEdificios);
router.delete('/:id', edificioController.eliminarEdificio);

module.exports = router;
