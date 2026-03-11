// ──────────────────────────────────────────────────
//  Auth Middleware — JWT verification (cookie-first)
// ──────────────────────────────────────────────────
const jwt = require('jsonwebtoken');
const AppError = require('../utils/AppError');
const User = require('../models/User');

/**
 * Extracts and verifies JWT.
 * Priority: HttpOnly cookie → Authorization header.
 */
const protect = async (req, res, next) => {
  try {
    let token;

    // 1️⃣  Check HttpOnly cookie first (BONUS feature)
    if (req.cookies && req.cookies.token) {
      token = req.cookies.token;
    }
    // 2️⃣  Fall back to Authorization header
    else if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer ')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return next(
        new AppError('You are not logged in. Please provide a token.', 401)
      );
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Check if user still exists
    const user = await User.findByPk(decoded.id);
    if (!user) {
      return next(
        new AppError('The user belonging to this token no longer exists.', 401)
      );
    }

    // Attach user to request
    req.user = user.toSafeJSON();
    next();
  } catch (err) {
    if (err.name === 'JsonWebTokenError') {
      return next(new AppError('Invalid token. Please log in again.', 401));
    }
    if (err.name === 'TokenExpiredError') {
      return next(new AppError('Token has expired. Please log in again.', 401));
    }
    next(err);
  }
};

module.exports = { protect };
