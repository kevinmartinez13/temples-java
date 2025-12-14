const mongoose = require('mongoose');

const cursoSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  descripcion: { type: String },
  profesor: { type: mongoose.Schema.Types.ObjectId, ref: 'Profesor' },
  clases: [{ type: mongoose.Schema.Types.ObjectId, ref: 'ClaseSesion' }]
});

module.exports = mongoose.model('Curso', cursoSchema);

