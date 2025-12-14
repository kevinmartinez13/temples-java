const Aula = require('../models/Aula');

// Crear aula
exports.crearAula = async (req, res) => {
  try {
    const aula = new Aula(req.body);
    await aula.save();
    res.status(201).json(aula);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Listar aulas
exports.listarAulas = async (req, res) => {
  try {
    const aulas = await Aula.find().populate('edificio').populate('clases');
    res.json(aulas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Eliminar aula
exports.eliminarAula = async (req, res) => {
  try {
    await Aula.findByIdAndDelete(req.params.id);
    res.json({ message: 'Aula eliminada' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
