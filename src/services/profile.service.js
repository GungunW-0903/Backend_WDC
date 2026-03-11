// ──────────────────────────────────────────────────
//  Profile Service — CRUD business logic
// ──────────────────────────────────────────────────
const User = require('../models/User');
const AppError = require('../utils/AppError');
const { updateProfileSchema } = require('../validators/profile.validator');

/**
 * Get a user's profile by ID (public-safe)
 */
const getProfile = async (userId) => {
  const user = await User.findByPk(userId, {
    attributes: { exclude: ['password'] },
  });
  if (!user) {
    throw new AppError('User not found.', 404);
  }
  return user;
};

/**
 * Update the authenticated user's profile
 */
const updateProfile = async (userId, data) => {
  // Validate input
  const { error, value } = updateProfileSchema.validate(data, {
    abortEarly: false,
  });
  if (error) {
    const messages = error.details.map((d) => d.message);
    throw new AppError(messages.join('. '), 400);
  }

  const user = await User.findByPk(userId);
  if (!user) {
    throw new AppError('User not found.', 404);
  }

  // Only update allowed fields
  const allowedFields = ['name', 'bio', 'phone', 'address', 'avatar_url'];
  allowedFields.forEach((field) => {
    if (value[field] !== undefined) {
      user[field] = value[field];
    }
  });

  await user.save();
  return user.toSafeJSON();
};

/**
 * Delete the authenticated user's account
 */
const deleteProfile = async (userId) => {
  const user = await User.findByPk(userId);
  if (!user) {
    throw new AppError('User not found.', 404);
  }
  await user.destroy();
  return true;
};

/**
 * Get all user profiles (paginated)
 */
const getAllProfiles = async (page = 1, limit = 10) => {
  const offset = (page - 1) * limit;
  const { count, rows } = await User.findAndCountAll({
    attributes: { exclude: ['password'] },
    offset,
    limit,
    order: [['created_at', 'DESC']],
  });

  return {
    users: rows,
    pagination: {
      total: count,
      page: parseInt(page, 10),
      pages: Math.ceil(count / limit),
      limit: parseInt(limit, 10),
    },
  };
};

module.exports = { getProfile, updateProfile, deleteProfile, getAllProfiles };
