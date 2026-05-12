const express = require("express");

const router = express.Router();

const {
  createSession,
  getCurrentSession,
  getSessionHistory,
} = require("../controllers/sessionController");

router.post("/create", createSession);

router.get("/current/:id", getCurrentSession);

router.get("/history/:userId", getSessionHistory);

module.exports = router;