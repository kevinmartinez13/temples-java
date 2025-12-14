const Calificacion = require('../models/Calificacion');

// Crear calificación
exports.crearCalificacion = async (req, res) => {
  try {
    const calificacion = new Calificacion(req.body);
    await calificacion.save();
    res.status(201).json(calificacion);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Listar calificaciones
exports.listarCalificaciones = async (req, res) => {
  try {
    const calificaciones = await Calificacion.find().populate('estudiante').populate('claseSesion');
    res.json(calificaciones);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Eliminar calificación
exports.eliminarCalificacion = async (req, res) => {
  try {
    await Calificacion.findByIdAndDelete(req.params.id);
    res.json({ message: 'Calificación eliminada' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
