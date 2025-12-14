const Matricula = require('../models/Matricula');

// Crear matrícula
exports.crearMatricula = async (req, res) => {
  try {
    const matricula = new Matricula(req.body);
    await matricula.save();
    res.status(201).json(matricula);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Listar matrículas
exports.listarMatriculas = async (req, res) => {
  try {
    const matriculas = await Matricula.find().populate('estudiante').populate('curso').populate('semestre');
    res.json(matriculas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Eliminar matrícula
exports.eliminarMatricula = async (req, res) => {
  try {
    await Matricula.findByIdAndDelete(req.params.id);
    res.json({ message: 'Matrícula eliminada' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
