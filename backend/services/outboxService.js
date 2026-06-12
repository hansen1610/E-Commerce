const Outbox = require('../models/Outbox');

/**
 * v10 Outbox Service (Trace Aware)
 */
async function createEvent(session, eventType, payloadData) {
  const { traceId, ...payload } = payloadData;
  
  const event = new Outbox({
    eventId: `${eventType}:${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    traceId: traceId || 'GEN_ERR', // Should always be passed from service
    eventType,
    payload,
    status: 'pending',
  });

  await event.save({ session });
  return event;
}

module.exports = { createEvent };
