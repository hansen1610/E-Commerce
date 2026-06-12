const mongoose = require('mongoose');

const MAX_RECENTLY_VIEWED = 20;
const MAX_LAST_ORDERS = 10;

const activitySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
    index: true,
  },
  recentlyViewed: {
    type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
    default: [],
  },
  lastOrders: {
    type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Order' }],
    default: [],
  },
});

module.exports = mongoose.model('Activity', activitySchema);
module.exports.MAX_RECENTLY_VIEWED = MAX_RECENTLY_VIEWED;
module.exports.MAX_LAST_ORDERS = MAX_LAST_ORDERS;
