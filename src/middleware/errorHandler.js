function errorHandler(err, req, res, next) {
  // If headers already sent, let Express handle it
  if (res.headersSent) {
    return next(err);
  }

  let status = err.status || 500;
  let message = err.message || "Internal Server Error";

  // Mongoose validation error → 400
  if (err.name === "ValidationError") {
    status = 400;
    message = Object.values(err.errors)
      .map((e) => e.message)
      .join(", ");
  }

  // Invalid ObjectId → 400
  if (err.name === "CastError") {
    status = 400;
    message = `Invalid ${err.path}: ${err.value}`;
  }

  // Duplicate key (e.g. unique email) → 409
  if (err.code === 11000) {
    status = 409;
    message = `Duplicate value for: ${Object.keys(err.keyValue).join(", ")}`;
  }

  // Log server errors (not client errors)
  if (status >= 500) {
    console.error(err);
    // Never leak stack traces to clients in production
    if (process.env.NODE_ENV === "production") {
      message = "Internal Server Error";
    }
  }

  res.status(status).json({ error: message });
}

export default errorHandler;
