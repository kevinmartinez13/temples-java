const Departamento = require('../models/Departamento');

// Crear departamento
exports.crearDepartamento = async (req, res) => {
  try {
    const departamento = new Departamento(req.body);
    await departamento.save();
    res.status(201).json(departamento);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Listar departamentos
exports.listarDepartamentos = async (req, res) => {
  try {
    const departamentos = await Departamento.find().populate('profesores');
    res.json(departamentos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Eliminar departamento
exports.eliminarDepartamento = async (req, res) => {
  try {
    await Departamento.findByIdAndDelete(req.params.id);
    res.json({ message: 'Departamento eliminado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
