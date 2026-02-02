"use strict";

/**
 * Node2Know — Express Middleware Chaining
 *
 * Middleware can be chained per-route.
 * Think “security rings” you must pass through to reach the destination.
 *
 * This repo demonstrates route-level middleware:
 *   app.get("/vip-lounge", logger, authCheck, suitCheck, handler)
 */

const express = require("express");
const app = express();

const logger = require("./middleware/logger");
const authCheck = require("./middleware/authCheck");
const suitCheck = require("./middleware/suitCheck");

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.type("html").send(`
    <h1>Middleware Chaining</h1>
    <p>Try the VIP lounge:</p>
    <ul>
      <li><a href="/vip-lounge">/vip-lounge</a> (fails Ring 2)</li>
      <li><a href="/vip-lounge?id=platinum">/vip-lounge?id=platinum</a> (fails Ring 3)</li>
      <li><a href="/vip-lounge?id=platinum&outfit=suit">/vip-lounge?id=platinum&outfit=suit</a> (success)</li>
    </ul>
  `);
});

app.get(
  "/vip-lounge",
  logger, // 1. Ring 1: Log the attempt
  authCheck, // 2. Ring 2: Check the ID
  suitCheck, // 3. Ring 3: Check the dress code
  (req, res) => {
    // 4. Destination Reached
    res.send("Welcome to the Platinum Club.");
  }
);

app.listen(PORT, () => {
  console.log(`Created process at PID: ${process.pid}`);
  console.log(`Listening on port: ${PORT}`);
  console.log(`Try: http://localhost:${PORT}/`);
  console.log(`Try: http://localhost:${PORT}/vip-lounge?id=platinum&outfit=suit`);
});
