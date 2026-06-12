const { formatResponse } = require('../dtos/responseFormatter');

/**
 * Global Error Handler (v11.1)
 * Masks internal stack traces and provides traceId correlation.
 */
const errorHandler = (err, req, res, next) => {
  console.error('[API_ERROR]', {
    message: err.message,
    traceId: req.traceId,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack
  });

  const statusCode = err.status || 500;
  const message = statusCode === 500 ? 'Internal server error' : err.message;

  res.status(statusCode).json(
    formatResponse({
      success: false,
      error: message,
      traceId: req.traceId
    })
  );
};

module.exports = errorHandler;
