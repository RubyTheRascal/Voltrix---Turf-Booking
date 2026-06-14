// voltrix-server/models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    phone: { type: String, required: true },
    password: { type: String, required: true }, // Store hashed passwords in a real app!
    role: { type: String, enum: ['user', 'owner', 'admin'], default: 'user' },
    status: { type: String, default: 'Active' } // e.g., Active, Suspended
}, { timestamps: true });

// Add methods for password hashing/comparison later if needed

module.exports = mongoose.model('User', userSchema);