const express = require('express');
const User = require('../models/User');
const Game = require('../models/Game');
const router = express.Router();

// Middleware para verificar el token (igual que en games.js)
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

// Obtener la biblioteca personal del usuario
router.get('/library', authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).populate('library');
        res.json(user.library);
    } catch (err) {
        res.status(500).send('Error en el servidor');
    }
});

// Agregar un juego a la biblioteca personal
router.post('/library', authMiddleware, async (req, res) => {
    const { gameId } = req.body;
    try {
        const user = await User.findById(req.user.id);
        // Evitar añadir el mismo juego dos veces
        if (user.library.includes(gameId)) {
            return res.status(400).json({ msg: 'El juego ya está en tu biblioteca' });
        }
        user.library.push(gameId);
        await user.save();
        res.json(user.library);
    } catch (err) {
        res.status(500).send('Error en el servidor');
    }
});

// Quitar un juego de la biblioteca personal
router.delete('/library/:gameId', authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        // $pull es un operador de MongoDB para quitar un elemento de un array
        user.library.pull(req.params.gameId);
        await user.save();
        res.json(user.library);
    } catch (err) {
        res.status(500).send('Error en el servidor');
    }
});

module.exports = router;