const ClaseSesion = require('../models/ClaseSesion');

// Crear clase
exports.crearClase = async (req, res) => {
  try {
    const clase = new ClaseSesion(req.body);
    await clase.save();
    res.status(201).json(clase);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Listar clases
exports.listarClases = async (req, res) => {
  try {
    const clases = await ClaseSesion.find().populate('curso').populate('aula').populate('calificaciones');
    res.json(clases);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Eliminar clase
exports.eliminarClase = async (req, res) => {
  try {
    await ClaseSesion.findByIdAndDelete(req.params.id);
    res.json({ message: 'Clase eliminada' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
