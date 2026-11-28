// An error that carries an HTTP status code.
// Usage: throw new ApiError(404, "Batch not found");
class ApiError extends Error {
  constructor(statusCode, message, details) {
    super(message);
    this.statusCode = statusCode;
    this.details = details; // optional extra info, e.g. safety check error codes
  }
}

module.exports = ApiError;
