const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { users } = require('../db');
const auth = require('../middleware/auth');

// Signup
router.post('/signup', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (users.find(u => u.username === username)) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = {
            _id: Date.now().toString(),
            username,
            password: hashedPassword,
            token: null
        };
        users.push(newUser);

        res.status(201).json({ message: 'User created successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error creating user' });
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = users.find(u => u.username === username);

        if (!user) return res.status(400).json({ message: 'Invalid username/password' });

        // Single Device Check
        if (user.token) {
            return res.status(403).json({ message: 'You are already logged in on another device.' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: 'Invalid username/password' });

        const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET || 'secretkey');

        // Save token to DB
        user.token = token;

        res.json({ token, username: user.username });
    } catch (error) {
        res.status(500).json({ message: 'Login error' });
    }
});

// Logout
router.post('/logout', auth, (req, res) => {
    try {
        const user = users.find(u => u._id === req.user._id);
        if (user) user.token = null;
        res.json({ message: 'Logged out successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Logout error' });
    }
});

module.exports = router;
