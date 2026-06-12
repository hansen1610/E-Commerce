const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Wallet = require('../models/Wallet');
const Activity = require('../models/Activity');
const Cart = require('../models/Cart');

/**
 * Generate JWT token for a user
 */
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

/**
 * Register a new user
 * Creates companion Wallet, Activity, and Cart documents
 */
const register = async ({ name, email, password, role, bankAccount }) => {
  // Check if user exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    const err = new Error('Email already registered');
    err.statusCode = 400;
    throw err;
  }

  // Create user
  const user = await User.create({
    name,
    email,
    password,
    role,
    bankAccount: bankAccount || {},
  });

  // Create companion documents
  await Promise.all([
    Wallet.create({ userId: user._id }),
    Activity.create({ userId: user._id }),
    Cart.create({ userId: user._id }),
  ]);

  const token = generateToken(user._id);

  return {
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    token,
  };
};

/**
 * Login an existing user
 */
const login = async ({ email, password }) => {
  // Find user with password field included
  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    const err = new Error('Invalid email or password');
    err.statusCode = 401;
    throw err;
  }

  // Verify password
  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    const err = new Error('Invalid email or password');
    err.statusCode = 401;
    throw err;
  }

  const token = generateToken(user._id);

  return {
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    token,
  };
};

module.exports = { register, login };
