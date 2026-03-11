// ──────────────────────────────────────────────────
//  Auth Controller — route handlers
// ──────────────────────────────────────────────────
const authService = require('../services/auth.service');

/**
 * Helper: set HttpOnly cookie on response
 */
const setTokenCookie = (res, token) => {
  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: parseInt(process.env.COOKIE_MAX_AGE, 10) || 86400000, // 24 h
  });
};

/**
 * POST /api/auth/signup
 */
const signup = async (req, res, next) => {
  try {
    const { token, user } = await authService.signup(req.body);

    // Set HttpOnly cookie (BONUS)
    setTokenCookie(res, token);

    res.status(201).json({
      success: true,
      message: 'Account created successfully',
      data: {
        user,
        token, // also in response body for clients that don't use cookies
      },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/auth/login
 */
const login = async (req, res, next) => {
  try {
    const { token, user } = await authService.login(req.body);

    // Set HttpOnly cookie (BONUS)
    setTokenCookie(res, token);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        user,
        token,
      },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/auth/me — returns authenticated user's details
 */
const getMe = async (req, res, next) => {
  try {
    const user = await authService.getMe(req.user.id);

    res.status(200).json({
      success: true,
      message: 'Authenticated user details',
      data: { user },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/auth/logout — clears the HttpOnly cookie
 */
const logout = (req, res) => {
  res.cookie('token', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    expires: new Date(0),
  });

  res.status(200).json({
    success: true,
    message: 'Logged out successfully',
  });
};

module.exports = { signup, login, getMe, logout };
