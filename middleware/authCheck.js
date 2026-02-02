"use strict";

/**
 * authCheck middleware (Ring 2)
 * Use query params for easy browser testing:
 *   /vip-lounge?id=platinum
 *   /vip-lounge?id=guest
 */
module.exports = (req, res, next) => {
  const { id } = req.query;

  if (id === "platinum") {
    req.memberTier = "platinum";
    return next();
  }

  return res.status(401).send("No ID. No entry. (Try ?id=platinum)");
};
