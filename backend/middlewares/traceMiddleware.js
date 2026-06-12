const { v4: uuidv4 } = require('uuid');

/**
 * Global Trace Middleware
 * Injects a unique traceId per request for monitoring.
 */
const traceMiddleware = (req, res, next) => {
  req.traceId = req.headers['x-trace-id'] || uuidv4();
  next();
};

module.exports = traceMiddleware;
