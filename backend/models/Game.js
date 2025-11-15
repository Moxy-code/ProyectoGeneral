const mongoose = require('mongoose');

// Definimos el esquema para un juego
const GameSchema = new mongoose.Schema({
    title: { type: String, required: true },
    genre: { type: String, required: true },
    platform: { type: String, required: true },
    // Las reseñas serán un array de IDs que hacen referencia al modelo de Review
    reviews: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Review' }]
});

module.exports = mongoose.model('Game', GameSchema);