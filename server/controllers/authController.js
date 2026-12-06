const pool = require('../db');
const bcrypt = require('bcrypt');

// 1. Register Function (Sign up ke liye)
exports.registerUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        const normalizedName = typeof name === 'string' ? name.trim() : '';
        const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
        const normalizedPassword = typeof password === 'string' ? password : '';
        const normalizedRole = typeof role === 'string' ? role.trim().toLowerCase() : 'buyer';

        if (!normalizedName || !normalizedEmail || !normalizedPassword ||
            !['buyer', 'seller'].includes(normalizedRole)) {
            return res.status(400).json({ error: 'Name, email, password, and a valid role are required.' });
        }

        const userExists = await pool.query(
            'SELECT id FROM users WHERE lower(trim(email)) = $1',
            [normalizedEmail]
        );
        if (userExists.rows.length > 0) {
            return res.status(400).json({ error: 'User already exists with this email.' });
        }

        const hashedPassword = await bcrypt.hash(normalizedPassword, 10);
        const newUser = await pool.query(
            'INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id, name, email, role',
            [normalizedName, normalizedEmail, hashedPassword, normalizedRole]
        );

        res.status(201).json({ message: 'Registration successful', user: newUser.rows[0] });
    } catch (err) {
        console.error('Registration Error:', err.message);
        res.status(500).json({ error: 'Server error during registration' });
    }
};

// 2. Login Function (Existing data match karne ke liye)
exports.loginUser = async (req, res) => {
    try {
        const { email, password, role } = req.body;
        const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
        const normalizedPassword = typeof password === 'string' ? password : '';
        const requestedRole = typeof role === 'string' ? role.trim().toLowerCase() : '';

        if (!normalizedEmail || !normalizedPassword ||
            (requestedRole && !['buyer', 'seller'].includes(requestedRole))) {
            return res.status(400).json({ error: 'Email, password, and a valid role are required.' });
        }

        const result = await pool.query(
            'SELECT id, name, email, password, role FROM users WHERE lower(trim(email)) = $1',
            [normalizedEmail]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({ error: 'Invalid email or password.' });
        }

        const user = result.rows[0];
        const storedRole = String(user.role || '').trim().toLowerCase();
        const isHashedPassword = typeof user.password === 'string' && /^\$2[aby]\$/.test(user.password);
        const passwordMatches = isHashedPassword
            ? await bcrypt.compare(normalizedPassword, user.password)
            : normalizedPassword === user.password;

        if (!passwordMatches || !['buyer', 'seller'].includes(storedRole) ||
            (requestedRole && requestedRole !== storedRole)) {
            return res.status(401).json({ error: 'Invalid email, password, or account type.' });
        }

        if (!isHashedPassword) {
            const hashedPassword = await bcrypt.hash(normalizedPassword, 10);
            await pool.query('UPDATE users SET password = $1 WHERE id = $2', [hashedPassword, user.id]);
        }

        res.status(200).json({
            message: 'Login successful',
            user: { id: user.id, name: user.name, email: user.email, role: storedRole }
        });
    } catch (err) {
        console.error('Login Error:', err.message);
        res.status(500).json({ error: 'Server error during login' });
    }
};