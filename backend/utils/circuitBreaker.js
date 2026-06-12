/**
 * Distributed Circuit Breaker (v10)
 * Provides fail-fast protection for downstream dependencies.
 */

class CircuitBreaker {
  constructor(name, options = {}) {
    this.name = name;
    this.threshold = options.threshold || 5;
    this.cooldown = options.cooldown || 30000; // 30s
    
    this.state = 'CLOSED'; // CLOSED, OPEN, HALF_OPEN
    this.failures = 0;
    this.nextAttempt = 0;
  }

  async execute(fn) {
    if (this.state === 'OPEN') {
      if (Date.now() > this.nextAttempt) {
        this.state = 'HALF_OPEN';
      } else {
        throw new Error(`[CIRCUIT_OPEN] ${this.name} is currently unavailable.`);
      }
    }

    try {
      const result = await fn();
      this.onSuccess();
      return result;
    } catch (err) {
      this.onFailure(err);
      throw err;
    }
  }

  onSuccess() {
    this.failures = 0;
    this.state = 'CLOSED';
    console.log(`[CIRCUIT_CLOSED] ${this.name} restored.`);
  }

  onFailure(err) {
    this.failures++;
    console.error(`[CIRCUIT_FAIL] ${this.name} fail #${this.failures}: ${err.message}`);
    
    if (this.failures >= this.threshold) {
      this.state = 'OPEN';
      this.nextAttempt = Date.now() + this.cooldown;
      console.error(`[CIRCUIT_OPEN] ${this.name} tripped for ${this.cooldown}ms.`);
    }
  }
}

// Global registry
const breakers = new Map();

const getBreaker = (name, options) => {
  if (!breakers.has(name)) {
    breakers.set(name, new CircuitBreaker(name, options));
  }
  return breakers.get(name);
};

module.exports = { getBreaker };
