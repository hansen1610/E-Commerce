const Activity = require('../models/Activity');
const { MAX_RECENTLY_VIEWED } = require('../models/Activity');

/**
 * Get user activity (recently viewed + last orders)
 */
const getActivity = async (userId) => {
  let activity = await Activity.findOne({ userId })
    .populate('recentlyViewed', 'name price images')
    .populate('lastOrders', 'totalPrice status createdAt');

  if (!activity) {
    activity = await Activity.create({ userId });
  }

  return activity;
};

/**
 * Track a product view
 * Adds to recentlyViewed, removes duplicates, caps at MAX_RECENTLY_VIEWED
 */
const trackView = async (userId, productId) => {
  // Remove existing entry (if any) and push to end
  await Activity.findOneAndUpdate(
    { userId },
    {
      $pull: { recentlyViewed: productId },
    },
    { upsert: true }
  );

  await Activity.findOneAndUpdate(
    { userId },
    {
      $push: {
        recentlyViewed: {
          $each: [productId],
          $slice: -MAX_RECENTLY_VIEWED,
        },
      },
    },
    { upsert: true }
  );

  return { message: 'View tracked successfully' };
};

module.exports = { getActivity, trackView };
