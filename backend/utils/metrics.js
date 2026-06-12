// In-memory metrics store (v7)
const metrics = {
  queue_size: 0,
  processing_time_total: 0,
  processing_count: 0,
  failure_count: 0,
};

/**
 * Increment current queue size metric
 */
const incrementQueue = () => {
  metrics.queue_size += 1;
};

/**
 * Decrement current queue size metric
 */
const decrementQueue = () => {
  metrics.queue_size -= 1;
};

/**
 * Record job processing time in ms
 * @param {number} ms 
 */
const recordProcessingTime = (ms) => {
  metrics.processing_time_total += ms;
  metrics.processing_count += 1;
};

/**
 * Increment global failure counter
 */
const incrementFailure = () => {
  metrics.failure_count += 1;
};

/**
 * Get snapshot of current metrics
 */
const getMetrics = () => ({
  ...metrics,
  avg_processing_time: metrics.processing_count ? metrics.processing_time_total / metrics.processing_count : 0,
});

module.exports = {
  incrementQueue,
  decrementQueue,
  recordProcessingTime,
  incrementFailure,
  getMetrics,
};
