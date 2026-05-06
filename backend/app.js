const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Inicializamos la aplicación
const app = express();

// Middlewares necesarios
app.use(cors());
app.use(express.json()); // Permite recibir datos en formato JSON en los POST/PUT

// Conexión a MongoDB usando Mongoose
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('¡Conectado a la base de datos MongoDB!'))
  .catch((error) => console.error('Error de conexión:', error));

// Importamos las rutas
const superheroesRoutes = require('./routes/superheroes');

// Le decimos a Express que use estas rutas cuando alguien entre a /api/superheroes
app.use('/api/superheroes', superheroesRoutes);

// Ruta de prueba simple
app.get('/', (req, res) => {
  res.send('API de Superhéroes funcionando al 100%');
});

// Levantamos el servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});