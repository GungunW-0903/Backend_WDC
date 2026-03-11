// ──────────────────────────────────────────────────
//  Profile Controller — CRUD route handlers
// ──────────────────────────────────────────────────
const profileService = require('../services/profile.service');

/**
 * GET /api/profile — get current user's profile
 */
const getMyProfile = async (req, res, next) => {
  try {
    const user = await profileService.getProfile(req.user.id);
    res.status(200).json({
      success: true,
      data: { user },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/profile/all — get all profiles (paginated)
 */
const getAllProfiles = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const result = await profileService.getAllProfiles(page, limit);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/profile/:id — get any user's profile by ID
 */
const getProfileById = async (req, res, next) => {
  try {
    const user = await profileService.getProfile(req.params.id);
    res.status(200).json({
      success: true,
      data: { user },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /api/profile — update current user's profile
 */
const updateProfile = async (req, res, next) => {
  try {
    const user = await profileService.updateProfile(req.user.id, req.body);
    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: { user },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /api/profile — delete current user's account
 */
const deleteProfile = async (req, res, next) => {
  try {
    await profileService.deleteProfile(req.user.id);

    // Clear auth cookie
    res.cookie('token', '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      expires: new Date(0),
    });

    res.status(200).json({
      success: true,
      message: 'Account deleted successfully',
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getMyProfile,
  getAllProfiles,
  getProfileById,
  updateProfile,
  deleteProfile,
};
