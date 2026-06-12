/**
 * Global Tracing Utility (v10)
 * Maps event lifecycle stages with traceId propagation.
 */

const TRACE_STAGES = [
  'OUTBOX_CREATED',
  'OUTBOX_PUBLISHED',
  'EVENT_RECEIVED',
  'EVENT_PROCESSED',
  'FAILED'
];

/**
 * Trace an event through a specific lifecycle stage
 * @param {string} eventId 
 * @param {string} stage 
 * @param {object} context - Must include traceId
 */
const trace = (eventId, stage, context = {}) => {
  const { traceId, ...metadata } = context;
  
  if (!traceId) {
    console.warn(`[TRACING_WARN] Missing traceId for event ${eventId} at stage ${stage}`);
  }

  if (!TRACE_STAGES.includes(stage)) {
    console.warn(`[TRACING_WARN] Unknown stage: ${stage}`);
  }

  console.log('[TRACING]', {
    eventId,
    traceId: traceId || 'N/A',
    stage,
    timestamp: new Date().toISOString(),
    ...metadata
  });
};

module.exports = { trace };
