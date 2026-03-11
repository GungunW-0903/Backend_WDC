// ──────────────────────────────────────────────────
//  AppError — Custom operational error class
// ──────────────────────────────────────────────────
class AppError extends Error {
  /**
   * @param {string}  message    - Human-readable error description
   * @param {number}  statusCode - HTTP status code (e.g. 400, 401, 404)
   */
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;
