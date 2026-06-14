// voltrix-server/routes/users.js
const express = require('express');
const router = express.Router();
const User = require('../models/User'); // Import the User model

// --- User Registration ---
router.post('/register', async (req, res) => {
    try {
        const { name, email, phone, password, role } = req.body; // Add role if needed from form

        // Basic validation
        if (!name || !email || !phone || !password) {
            return res.status(400).json({ message: 'Please provide name, email, phone, and password.' });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            return res.status(400).json({ message: 'Email already registered.' });
        }

        // !! IMPORTANT: Hash the password here in a real application !!
        // const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            email: email.toLowerCase(),
            phone,
            password: password, // Use hashedPassword in real app
            role: role || 'user' // Default to 'user' if not provided
        });

        const savedUser = await newUser.save();
        // Don't send password back
        res.status(201).json({
            _id: savedUser._id,
            name: savedUser.name,
            email: savedUser.email,
            role: savedUser.role
        });

    } catch (error) {
        console.error("Registration error:", error);
        res.status(500).json({ message: 'Error registering user.' });
    }
});

// --- User Login ---
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: 'Please provide email and password.' });
        }

        const user = await User.findOne({ email: email.toLowerCase() });

        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials.' }); // User not found
        }

        // !! IMPORTANT: Compare hashed password here in a real application !!
        // const isMatch = await bcrypt.compare(password, user.password);
        const isMatch = (password === user.password); // Simple comparison (INSECURE)

        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials.' }); // Password incorrect
        }
         if (user.status !== 'Active') {
            return res.status(403).json({ message: 'Account is suspended. Please contact support.' });
        }


        // Login successful - send back user info (excluding password)
        // In a real app, you'd send a JWT token here instead
        res.status(200).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            role: user.role
            // token: generatedToken // Send JWT token
        });

    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ message: 'Error logging in.' });
    }
});

// --- Add GET /profile and PUT /profile routes later ---

module.exports = router;