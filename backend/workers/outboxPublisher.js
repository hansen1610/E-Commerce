const mongoose = require('mongoose');
const Outbox = require('../models/Outbox');
const { getShard, DEFAULT_SHARD_COUNT } = require('./queue');
const { getShardId } = require('../utils/partitioner');
const { trace } = require('../utils/tracing');
const { incrementQueue } = require('../utils/metrics');
const connectDB = require('../config/db');

/**
 * v10 Scalable Distributed Publisher
 * Deterministically routes events to partitions to preserve ordering.
 */
async function runPublisher() {
  if (mongoose.connection.readyState !== 1) await connectDB();
  
  try {
    const events = await Outbox.find({ status: 'pending' })
      .limit(50)
      .sort({ createdAt: 1 });

    if (events.length === 0) return;

    for (const event of events) {
      try {
        const orderId = event.payload?.orderId || event.eventId;
        const shardIndex = getShardId(orderId, DEFAULT_SHARD_COUNT);
        const { queue } = getShard(shardIndex);

        // Enqueue with traceId preservation
        await queue.add(event.eventType, {
          ...event.payload,
          traceId: event.traceId
        }, {
          jobId: event.eventId.replace(/:/g, '_'),
        });

        event.status = 'processed';
        event.processedAt = new Date();
        await event.save();

        trace(event.eventId, 'OUTBOX_PUBLISHED', { 
          traceId: event.traceId || 'GEN_TRACE',
          shard: shardIndex,
          orderId 
        });
        
        incrementQueue();
      } catch (enqueueErr) {
        console.error(`[PUBLISH_FAIL] ${event.eventId}: ${enqueueErr.message}`);
      }
    }
  } catch (err) {
    console.error(`[PUBLISHER_POLL_FAIL] ${err.message}`);
  }
}

if (require.main === module) {
  setInterval(runPublisher, 5000);
}

module.exports = { runPublisher };
