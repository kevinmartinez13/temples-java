const Edificio = require('../models/Edificio');

// Crear edificio
exports.crearEdificio = async (req, res) => {
  try {
    const edificio = new Edificio(req.body);
    await edificio.save();
    res.status(201).json(edificio);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Listar edificios
exports.listarEdificios = async (req, res) => {
  try {
    const edificios = await Edificio.find().populate('aulas');
    res.json(edificios);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Eliminar edificio
exports.eliminarEdificio = async (req, res) => {
  try {
    await Edificio.findByIdAndDelete(req.params.id);
    res.json({ message: 'Edificio eliminado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
