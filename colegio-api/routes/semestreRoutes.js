const express = require('express');
const router = express.Router();
const semestreController = require('../controllers/semestreController');

router.post('/', semestreController.crearSemestre);
router.get('/', semestreController.listarSemestres);
router.delete('/:id', semestreController.eliminarSemestre);

module.exports = router;
