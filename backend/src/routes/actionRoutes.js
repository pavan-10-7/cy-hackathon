const express = require("express");

const router = express.Router();

const {
  verifySensitiveAction,
} = require("../controllers/actionController");

router.post("/verify", verifySensitiveAction);

module.exports = router;