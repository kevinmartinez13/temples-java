const mongoose = require('mongoose');

const calificacionSchema = new mongoose.Schema({
  estudiante: { type: mongoose.Schema.Types.ObjectId, ref: 'Estudiante', required: true },
  claseSesion: { type: mongoose.Schema.Types.ObjectId, ref: 'ClaseSesion', required: true },
  nota: { type: Number, required: true, min: 0, max: 100 },
  fecha: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Calificacion', calificacionSchema);
