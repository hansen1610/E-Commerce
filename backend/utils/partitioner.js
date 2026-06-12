/**
 * Deterministic Partitioner (v10)
 * Uses a simple hash-modulo strategy to map entity IDs to shards.
 * Guarantees that the same entity always maps to the same processing shard.
 */

/**
 * Compute shard ID for a given key
 * @param {string} key - The entity ID (e.g. orderId)
 * @param {number} shardCount - Total number of shards
 * @returns {number} Shard ID (0 to shardCount-1)
 */
function getShardId(key, shardCount = 10) {
  if (!key) return 0;
  
  // Simple deterministic hash
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    const char = key.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0; // Convert to 32bit integer
  }
  
  return Math.abs(hash) % shardCount;
}

module.exports = { getShardId };
