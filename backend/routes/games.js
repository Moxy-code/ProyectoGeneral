const express = require('express');
const Game = require('../models/Game');
const Review = require('../models/Review');
const router = express.Router();

// Middleware para verificar el token de usuario
const authMiddleware = (req, res, next) => {
    const token = req.header('x-auth-token');
    if (!token) return res.status(401).json({ msg: 'No hay token, permiso no válido' });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded.user;
        next();
    } catch (err) {
        res.status(401).json({ msg: 'Token no es válido' });
    }
};
const jwt = require('jsonwebtoken');
require('dotenv').config();

// Obtener todos los juegos
router.get('/', async (req, res) => {
    try {
        const games = await Game.find().populate('reviews'); // 'populate' trae los datos de las reseñas
        res.json(games);
    } catch (err) {
        res.status(500).send('Error en el servidor');
    }
});

// Agregar un nuevo juego
router.post('/', async (req, res) => {
    const { title, genre, platform } = req.body;
    try {
        const newGame = new Game({ title, genre, platform });
        await newGame.save();
        res.json(newGame);
    } catch (err) {
        res.status(500).send('Error en el servidor');
    }
});

// Eliminar un juego
router.delete('/:id', async (req, res) => {
    try {
        await Game.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Juego eliminado' });
    } catch (err) {
        res.status(500).send('Error en el servidor');
    }
});

// Agregar una reseña a un juego
router.post('/:id/reviews', authMiddleware, async (req, res) => {
    const { text } = req.body;
    try {
        const newReview = new Review({
            text,
            author: req.user.id, // El autor es el usuario logueado
            game: req.params.id // El juego es el que viene en la URL
        });
        await newReview.save();

        // Añadir la reseña al array de reseñas del juego
        const game = await Game.findById(req.params.id);
        game.reviews.push(newReview._id);
        await game.save();

        res.json(newReview);
    } catch (err) {
        res.status(500).send('Error en el servidor');
    }
});

// Eliminar una reseña
router.delete('/reviews/:reviewId', authMiddleware, async (req, res) => {
    try {
        const review = await Review.findById(req.params.reviewId);
        // Comprobar si el usuario que elimina es el autor de la reseña
        if (review.author.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'No autorizado' });
        }

        await Review.findByIdAndDelete(req.params.reviewId);

        // Quitar la reseña del array del juego
        await Game.findByIdAndUpdate(review.game, { $pull: { reviews: req.params.reviewId } });

        res.json({ msg: 'Reseña eliminada' });
    } catch (err) {
        res.status(500).send('Error en el servidor');
    }
});

module.exports = router;