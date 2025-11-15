const mongoose = require('mongoose');

// Definimos el esquema para una reseña
const ReviewSchema = new mongoose.Schema({
    text: { type: String, required: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    game: { type: mongoose.Schema.Types.ObjectId, ref: 'Game', required: true }
});

module.exports = mongoose.model('Review', ReviewSchema);