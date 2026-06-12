const { Worker, connection, shards } = require('./queue');
const mongoose = require('mongoose');
const { handlePayment } = require('./paymentHandler');
const { trace } = require('../utils/tracing');
const { recordProcessingTime, incrementFailure, decrementQueue } = require('../utils/metrics');
const { triggerAlert } = require('../utils/alerting');
const connectDB = require('../config/db');

const SHARD_ID = process.env.SHARD_ID ? parseInt(process.env.SHARD_ID) : 0;
const queueName = `events_shard_${SHARD_ID}`;
const currentShard = shards.find(s => s.id === SHARD_ID);

/**
 * v10.1 Scalable Shard Worker
 * Cleanly decoupled from idempotency logic. 
 * Correctness is now handled atomically by the domain handlers.
 */
const worker = new Worker(
  queueName,
  async (job) => {
    if (mongoose.connection.readyState !== 1) await connectDB();
    const startTime = Date.now();
    const { id, name, data, attemptsMade } = job;
    const { traceId, ...payload } = data;
    
    trace(id, 'EVENT_RECEIVED', { traceId, shard: SHARD_ID, attempt: attemptsMade + 1 });

    try {
      // Logic execution - Handler now handles its own idempotency atomically
      let result;
      if (name === 'ORDER_PAID') {
        result = await handlePayment({ id, traceId, payload });
      } else {
        result = { success: true, message: 'Event ignored' };
      }

      trace(id, 'EVENT_PROCESSED', { traceId, duration: Date.now() - startTime });
      recordProcessingTime(Date.now() - startTime);
      decrementQueue();
      
      return result;
    } catch (err) {
      trace(id, 'FAILED', { traceId, error: err.message, attempt: attemptsMade + 1 });
      incrementFailure();
      
      if (attemptsMade >= 4) {
        await currentShard.dlq.add(name, { ...data, error: err.message }, { jobId: `DLQ:${id}` });
        triggerAlert('DLQ_INSERTION', { eventId: id, traceId, error: err.message });
      }

      throw err;
    }
  },
  { 
    connection, 
    concurrency: 5,
    limiter: { max: 100, duration: 1000 }
  }
);

console.log(`[WORKER_READY] Listening to shard ${SHARD_ID}`);
module.exports = worker;
