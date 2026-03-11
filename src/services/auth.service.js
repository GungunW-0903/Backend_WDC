// ──────────────────────────────────────────────────
//  Auth Service — business logic for authentication
// ──────────────────────────────────────────────────
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const { signupSchema, loginSchema } = require('../validators/auth.validator');

const SALT_ROUNDS = 12;

/**
 * Sign a JWT for the given user ID
 */
const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '24h',
  });

/**
 * Register a new user
 */
const signup = async (data) => {
  // 1. Validate input
  const { error, value } = signupSchema.validate(data, { abortEarly: false });
  if (error) {
    const messages = error.details.map((d) => d.message);
    throw new AppError(messages.join('. '), 400);
  }

  // 2. Check for duplicate email
  const existing = await User.findOne({ where: { email: value.email } });
  if (existing) {
    throw new AppError('An account with this email already exists.', 409);
  }

  // 3. Hash password
  value.password = await bcrypt.hash(value.password, SALT_ROUNDS);

  // 4. Create user
  const user = await User.create(value);

  // 5. Generate JWT
  const token = signToken(user.id);

  return { token, user: user.toSafeJSON() };
};

/**
 * Authenticate an existing user
 */
const login = async (data) => {
  // 1. Validate input
  const { error, value } = loginSchema.validate(data, { abortEarly: false });
  if (error) {
    const messages = error.details.map((d) => d.message);
    throw new AppError(messages.join('. '), 400);
  }

  // 2. Find user by email
  const user = await User.findOne({ where: { email: value.email } });
  if (!user) {
    throw new AppError('Invalid email or password.', 401);
  }

  // 3. Compare passwords
  const isMatch = await user.comparePassword(value.password);
  if (!isMatch) {
    throw new AppError('Invalid email or password.', 401);
  }

  // 4. Generate JWT
  const token = signToken(user.id);

  return { token, user: user.toSafeJSON() };
};

/**
 * Get current user's details from token
 */
const getMe = async (userId) => {
  const user = await User.findByPk(userId, {
    attributes: { exclude: ['password'] },
  });
  if (!user) {
    throw new AppError('User not found.', 404);
  }
  return user;
};

module.exports = { signup, login, getMe, signToken };
