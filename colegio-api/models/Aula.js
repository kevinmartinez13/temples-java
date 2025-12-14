const mongoose = require('mongoose');

const aulaSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  capacidad: { type: Number },
  edificio: { type: mongoose.Schema.Types.ObjectId, ref: 'Edificio' },
  clases: [{ type: mongoose.Schema.Types.ObjectId, ref: 'ClaseSesion' }]
});

module.exports = mongoose.model('Aula', aulaSchema);
