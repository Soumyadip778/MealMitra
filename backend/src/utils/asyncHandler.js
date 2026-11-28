// Wraps an async controller so any thrown error goes to errorHandler
// without needing try/catch in every function.
module.exports = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
