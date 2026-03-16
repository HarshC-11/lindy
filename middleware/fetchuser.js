var jwt = require('jsonwebtoken');
// use env variable for JWT secret, fallback for development
const JWT_SECRET = process.env.JWT_SECRET || 'Harshisagoodb$oy';

const fetchuser = (req, res, next) => {
    // Get the JWT token from auth-token header
    const token = req.header('auth-token');
    if (!token) {
        return res.status(401).send({"error": "Please authenticate using a valid token"});
    }

    try {
        // Verify token and append user info to request
        const data = jwt.verify(token, JWT_SECRET);
        req.user = data.user;
        next();
    } catch (error) {
        return res.status(401).send({"error": "Please authenticate using a valid token"});
    }
};

module.exports = fetchuser;