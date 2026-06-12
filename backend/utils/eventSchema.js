const { v4: uuidv4 } = require('uuid');

/**
 * Principal-grade event generator
 * @param {string} type - Event type constant
 * @param {object} payload - Event data
 * @returns {object} Standardized event envelope
 */
function generateEvent(type, payload) {
  if (!type || !payload) throw new Error('Invalid event parameters');
  
  return {
    id: `${type}:${uuidv4()}`,
    type,
    version: 1,
    timestamp: new Date().toISOString(),
    payload,
  };
}

module.exports = { generateEvent };
