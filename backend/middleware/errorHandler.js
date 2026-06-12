const { error } = require('../utils/response');

/**
 * Global error handling middleware
 * Catches all unhandled errors and returns consistent JSON response
 */
const errorHandler = (err, req, res, _next) => {
  console.error('❌ Unhandled Error:', err.message);

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return error(res, messages.join('. '), 400);
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue).join(', ');
    return error(res, `Duplicate value for: ${field}`, 400);
  }

  // Mongoose CastError (invalid ObjectId)
  if (err.name === 'CastError') {
    return error(res, `Invalid ${err.path}: ${err.value}`, 400);
  }

  // Default server error
  return error(res, err.message || 'Internal Server Error', err.statusCode || 500);
};

module.exports = errorHandler;
