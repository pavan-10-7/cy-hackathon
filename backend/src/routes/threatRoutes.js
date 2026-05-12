const express = require("express");

const router = express.Router();

const {
  getLiveThreat,
  getThreatHistory,
} = require("../controllers/threatController");

router.get("/live/:sessionId", getLiveThreat);

router.get("/history/:sessionId", getThreatHistory);

module.exports = router;