const express = require("express");

const router = express.Router();

const {
  runDemoSimulation, 
  runAttackPlayback, 
  resetDemoSession,
  forceLockdown,
  restoreTrust,
} = require("../controllers/demoController");

router.post(
  "/simulate",
  runDemoSimulation
);

router.post(
  "/playback",
  runAttackPlayback
);

router.post(
  "/reset",
  resetDemoSession
);

router.post(
  "/lockdown",
  forceLockdown
);

router.post(
  "/restore",
  restoreTrust
);


module.exports = router;