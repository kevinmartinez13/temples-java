const mongoose = require('mongoose');

const estudianteSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  apellido: { type: String, required: true },
  email: { type: String },
  fechaNacimiento: { type: Date },
  matriculas: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Matricula' }]
});

module.exports = mongoose.model('Estudiante', estudianteSchema);
