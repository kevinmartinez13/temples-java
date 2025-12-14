const Curso = require('../models/Curso');

// Crear curso
exports.crearCurso = async (req, res) => {
  try {
    const curso = new Curso(req.body);
    await curso.save();
    res.status(201).json(curso);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Listar cursos
exports.listarCursos = async (req, res) => {
  try {
    const cursos = await Curso.find().populate('profesor', 'nombre apellido').populate('clases');
    res.json(cursos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Eliminar curso
exports.eliminarCurso = async (req, res) => {
  try {
    await Curso.findByIdAndDelete(req.params.id);
    res.json({ message: 'Curso eliminado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

