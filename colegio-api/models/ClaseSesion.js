const mongoose = require('mongoose');

const claseSesionSchema = new mongoose.Schema({
  fecha: { type: Date, required: true },
  curso: { type: mongoose.Schema.Types.ObjectId, ref: 'Curso', required: true },
  aula: { type: mongoose.Schema.Types.ObjectId, ref: 'Aula' },
  calificaciones: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Calificacion' }]
});

module.exports = mongoose.model('ClaseSesion', claseSesionSchema);
