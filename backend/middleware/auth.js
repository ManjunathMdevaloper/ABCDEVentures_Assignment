const jwt = require('jsonwebtoken');
const { users } = require('../db');

// This middleware verifies the user and handles the "one-session" rule.
// Basically, it checks if the token being sent matches the one we have stored.
module.exports = (req, res, next) => {
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
        return res.status(401).json({ message: 'No token found' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secretkey');

        // Here is my logic for the single-device login:
        // We find the user and check if their stored token matches the current one.
        const user = users.find(u => u._id === decoded._id && u.token === token);

        if (!user) {
            // If no match, it means they logged in somewhere else or their session is old.
            return res.status(401).json({ message: 'Session invalid. Only one device allowed at a time!' });
        }

        // Attach user to the request so we can use it in other routes
        req.user = user;
        req.token = token;
        next();
    } catch (error) {
        res.status(401).json({ message: 'Token is not valid' });
    }
};
