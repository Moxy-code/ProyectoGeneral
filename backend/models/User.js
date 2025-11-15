const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Definimos el esquema para un usuario
const UserSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    // La biblioteca personal será un array de IDs que hacen referencia a juegos
    library: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Game' }]
});

// Middleware para hashear la contraseña antes de guardar el usuario
UserSchema.pre('save', async function (next) {
    // Si la contraseña no ha sido modificada, no hacemos nada
    if (!this.isModified('password')) {
        return next();
    }
    // Generamos un "salt" y hasheamos la contraseña
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

module.exports = mongoose.model('User', UserSchema);