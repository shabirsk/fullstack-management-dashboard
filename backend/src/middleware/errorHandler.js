/**
 * AppError - Custom error class with status code for operational errors.
 * Use: `throw new AppError('Record not found', 404)` or `next(new AppError(...))`
 */
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Global error handler middleware.
 * - AppError instances: expose message with proper status code
 * - Unknown errors: return 500 with generic message
 */
function errorHandler(err, _req, res, _next) {
  console.error('[ERROR]', err);

  if (err.isOperational) {
    return res.status(err.statusCode).json({
      success: false,
      error: { message: err.message },
    });
  }

  // Programming or unknown errors
  const statusCode = err.statusCode || 500;
  const message = statusCode === 500 ? 'Internal server error' : err.message;

  res.status(statusCode).json({
    success: false,
    error: { message },
  });
}

// Maintain backward-compatible export: require() returns the function, .AppError gives the class
module.exports = errorHandler;
module.exports.AppError = AppError;
