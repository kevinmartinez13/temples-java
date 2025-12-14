const mongoose = require('mongoose');

const departamentoSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  descripcion: { type: String },
  profesores: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Profesor' }]
});

module.exports = mongoose.model('Departamento', departamentoSchema);
