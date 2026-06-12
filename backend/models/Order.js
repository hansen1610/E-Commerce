const mongoose = require('mongoose');

/**
 * Allowed state transitions (strict order lifecycle)
 * pending → paid → processing → shipped → completed
 * pending → cancelled (only cancel path)
 */
const ORDER_STATUSES = ['pending', 'paid', 'processing', 'shipped', 'completed', 'cancelled'];

const ORDER_TRANSITIONS = {
  pending: ['paid', 'cancelled'],
  paid: ['processing'],
  processing: ['shipped'],
  shipped: ['completed'],
  completed: [],
  cancelled: [],
};

const orderItemSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema({
  buyerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  sellerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  items: {
    type: [orderItemSchema],
    required: true,
    validate: {
      validator: (v) => v.length > 0,
      message: 'Order must have at least one item',
    },
  },
  totalPrice: {
    type: Number,
    required: true,
    min: 0,
  },
  status: {
    type: String,
    enum: ORDER_STATUSES,
    default: 'pending',
  },
  version: {
    type: Number,
    default: 1,
  },
  idempotencyKey: {
    type: String,
    unique: true,
    sparse: true,
  },
}, { timestamps: true });

/**
 * Validate a state transition
 * @param {string} from - current status
 * @param {string} to - desired status
 * @returns {boolean}
 */
orderSchema.statics.isValidTransition = function (from, to) {
  const allowed = ORDER_TRANSITIONS[from];
  return allowed && allowed.includes(to);
};

module.exports = mongoose.model('Order', orderSchema);
module.exports.ORDER_STATUSES = ORDER_STATUSES;
module.exports.ORDER_TRANSITIONS = ORDER_TRANSITIONS;
