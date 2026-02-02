"use strict";

/**
 * suitCheck middleware (Ring 3)
 * Dress code check:
 *   /vip-lounge?id=platinum&outfit=suit
 */
module.exports = (req, res, next) => {
  const { outfit } = req.query;

  if (outfit === "suit") {
    return next();
  }

  return res
    .status(403)
    .send("Dress code violation. (Try &outfit=suit)");
};
