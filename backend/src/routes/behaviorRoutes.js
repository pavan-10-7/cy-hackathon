const express = require("express");
const router = express.Router();

const {
  trackBehavior,
} = require("../controllers/behaviorController");

router.post("/track", trackBehavior);

module.exports = router;