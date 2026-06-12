/**
 * Global Alerting Utility (v7)
 * Hook for high-priority system failures.
 */

/**
 * Trigger an alert for critical failures
 * @param {string} type - Alert type (DLQ_INSERTION, HIGH_RETRY, FAILURE_SPIKE)
 * @param {object} payload - Contextual details
 */
const triggerAlert = (type, payload) => {
  // In v7, this logs with high visibility. 
  // Future extension: Slack/Email hooks.
  console.error(' [CRITICAL_ALERT]', {
    type,
    payload,
    timestamp: new Date().toISOString()
  });
};

module.exports = { triggerAlert };
