// Importar módulos necesarios
require('dotenv').config(); // Para usar variables de entorno del archivo .env
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Importar las rutas
const authRoutes = require('./routes/auth');
const gameRoutes = require('./routes/games');
const userRoutes = require('./routes/users');

// Crear la aplicación de Express
const app = express();

// Middlewares
app.use(cors()); // Permite peticiones desde otros orígenes (nuestro frontend)
app.use(express.json()); // Permite al servidor entender JSON en el cuerpo de las peticiones

// Conectar a la base de datos MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Conectado a MongoDB'))
    .catch((err) => console.error('Error al conectar a MongoDB:', err));

// Usar las rutas de la API
// Todas las rutas de autenticación empezarán con /api/auth
app.use('/api/auth', authRoutes);
// Todas las rutas de juegos empezarán con /api/games
app.use('/api/games', gameRoutes);
// Todas las rutas de usuarios empezarán con /api/users
app.use('/api/users', userRoutes);

// Iniciar el servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});