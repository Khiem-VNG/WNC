const express = require('express');
const jwt = require('jsonwebtoken');
const user = require('../models/User');

const dotenv = require('dotenv');
dotenv.config();

const router = express.Router();

// Đăng nhập
router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const foundUser = await user.findOne({ where: { username } });
        if (!foundUser || foundUser.password !== password) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        const token = jwt.sign(
            { userId: foundUser.id, username: foundUser.username },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );
        res.json({ token });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

//Register
router.post('/register', async (req, res) => {
    const { username, password } = req.body;    
    try {
        const existingUser = await user.findOne({ where: { username } });
        if (existingUser) {
            return res.status(409).json({ message: 'Username already exists' });
        }
        const newUser = await user.create({ username, password });
        res.status(201).json({ id: newUser.id, username: newUser.username });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

module.exports = router;


