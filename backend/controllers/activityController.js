const activityService = require('../services/activityService');
const { success, error } = require('../utils/response');

/**
 * GET /api/activity
 */
const getActivity = async (req, res, next) => {
  try {
    const activity = await activityService.getActivity(req.user._id);
    return success(res, activity, 'Activity retrieved successfully');
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/activity/view
 */
const trackView = async (req, res, next) => {
  try {
    const { productId } = req.body;
    if (!productId) return error(res, 'productId is required', 400);

    const result = await activityService.trackView(req.user._id, productId);
    return success(res, result, 'View tracked successfully');
  } catch (err) {
    next(err);
  }
};

module.exports = { getActivity, trackView };
