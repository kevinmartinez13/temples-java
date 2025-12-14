const express = require('express');
const router = express.Router();
const aulaController = require('../controllers/aulaController');

router.post('/', aulaController.crearAula);
router.get('/', aulaController.listarAulas);
router.delete('/:id', aulaController.eliminarAula);

module.exports = router;
