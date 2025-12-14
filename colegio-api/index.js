// index.js
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Rutas API
app.use('/api/estudiantes', require('./routes/estudianteRoutes'));
app.use('/api/profesores', require('./routes/profesorRoutes'));
app.use('/api/cursos', require('./routes/cursoRoutes'));
app.use('/api/aulas', require('./routes/aulaRoutes'));
app.use('/api/edificios', require('./routes/edificioRoutes'));
app.use('/api/departamentos', require('./routes/departamentoRoutes'));
app.use('/api/clases', require('./routes/claseSesionRoutes'));
app.use('/api/calificaciones', require('./routes/calificacionRoutes'));
app.use('/api/matriculas', require('./routes/matriculaRoutes'));
app.use('/api/semestres', require('./routes/semestreRoutes'));

// Conexión a MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('✅ Conectado a MongoDB'))
    .catch(err => console.error('❌ Error al conectar a MongoDB:', err));

// Servir index.html por defecto
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
