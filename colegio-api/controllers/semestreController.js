const Semestre = require('../models/Semestre');

// Crear semestre
exports.crearSemestre = async (req, res) => {
  try {
    const semestre = new Semestre(req.body);
    await semestre.save();
    res.status(201).json(semestre);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Listar semestres
exports.listarSemestres = async (req, res) => {
  try {
    const semestres = await Semestre.find().populate('cursos');
    res.json(semestres);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Eliminar semestre
exports.eliminarSemestre = async (req, res) => {
  try {
    await Semestre.findByIdAndDelete(req.params.id);
    res.json({ message: 'Semestre eliminado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
