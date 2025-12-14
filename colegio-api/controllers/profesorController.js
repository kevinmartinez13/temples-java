const Profesor = require('../models/Profesor');

// Crear profesor
exports.crearProfesor = async (req, res) => {
  try {
    const profesor = new Profesor(req.body);
    await profesor.save();
    res.status(201).json(profesor);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Listar todos los profesores
exports.listarProfesores = async (req, res) => {
  try {
    const profesores = await Profesor.find().populate('cursos');
    res.json(profesores);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Eliminar profesor
exports.eliminarProfesor = async (req, res) => {
  try {
    await Profesor.findByIdAndDelete(req.params.id);
    res.json({ message: 'Profesor eliminado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
