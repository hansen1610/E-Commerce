const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { error } = require('../utils/response');

/**
 * JWT Authentication Middleware
 * Extracts token from Authorization header, verifies, and attaches user to req
 */
const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return error(res, 'Access denied. No token provided.', 401);
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);
    if (!user) {
      return error(res, 'User not found. Token invalid.', 401);
    }

    req.user = user;
    next();
  } catch (err) {
    if (err.name === 'JsonWebTokenError') {
      return error(res, 'Invalid token.', 401);
    }
    if (err.name === 'TokenExpiredError') {
      return error(res, 'Token expired.', 401);
    }
    return error(res, 'Authentication failed.', 500);
  }
};

module.exports = authenticate;
