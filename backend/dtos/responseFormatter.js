/**
 * Standardized Response Formatter (v11.1)
 * Enforces the strict { success, data, error, traceId } envelope.
 */

const formatResponse = ({ success = true, data = null, error = null, traceId }) => {
  return {
    success,
    data,
    error,
    traceId
  };
};

module.exports = { formatResponse };
