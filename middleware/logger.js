"use strict";

/**
 * logger middleware (Ring 1)
 * Logs the attempt and passes control forward.
 */
module.exports = (req, res, next) => {
  console.log(`[LOG] ${req.method} ${req.path} @ ${new Date().toISOString()}`);
  next();
};
