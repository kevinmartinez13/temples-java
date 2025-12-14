const mongoose = require('mongoose');

const matriculaSchema = new mongoose.Schema({
  estudiante: { type: mongoose.Schema.Types.ObjectId, ref: 'Estudiante', required: true },
  curso: { type: mongoose.Schema.Types.ObjectId, ref: 'Curso', required: true },
  fechaMatricula: { type: Date, default: Date.now },
  semestre: { type: mongoose.Schema.Types.ObjectId, ref: 'Semestre' }
});

module.exports = mongoose.model('Matricula', matriculaSchema);
