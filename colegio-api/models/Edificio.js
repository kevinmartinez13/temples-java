const mongoose = require('mongoose');

const edificioSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  direccion: { type: String },
  aulas: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Aula' }]
});

module.exports = mongoose.model('Edificio', edificioSchema);
