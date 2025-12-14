const Estudiante = require('../models/Estudiante');

// Crear estudiante
exports.crearEstudiante = async (req, res) => {
  try {
    const estudiante = new Estudiante(req.body);
    await estudiante.save();
    res.status(201).json(estudiante);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Listar todos los estudiantes
exports.listarEstudiantes = async (req, res) => {
  try {
    const estudiantes = await Estudiante.find().populate('matriculas');
    res.json(estudiantes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Eliminar estudiante
exports.eliminarEstudiante = async (req, res) => {
  try {
    await Estudiante.findByIdAndDelete(req.params.id);
    res.json({ message: 'Estudiante eliminado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
