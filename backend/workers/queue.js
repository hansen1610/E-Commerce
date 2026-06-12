const { Queue, Worker } = require('bullmq');
const Redis = require('ioredis');

const connection = new Redis({
  host: process.env.REDIS_HOST || 'localhost',
  port: 6379,
  maxRetriesPerRequest: null,
});

const DEFAULT_SHARD_COUNT = 10;
const shards = [];

// Initialize N shard queues dynamically
for (let i = 0; i < DEFAULT_SHARD_COUNT; i++) {
  const queueName = `events_shard_${i}`;
  const queue = new Queue(queueName, {
    connection,
    defaultJobOptions: {
      attempts: 5,
      backoff: { type: 'exponential', delay: 2000 },
      removeOnComplete: true,
      removeOnFail: false,
    }
  });

  const dlq = new Queue(`${queueName}_dlq`, { connection });
  
  shards.push({ id: i, queue, dlq });
}

/**
 * Get shard by ID
 * @param {number} id 
 */
const getShard = (id) => shards[id] || shards[0];

module.exports = { 
  getShard,
  shards,
  connection, 
  Worker,
  DEFAULT_SHARD_COUNT
};
