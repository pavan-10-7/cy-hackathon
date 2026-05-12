const supabase = require("../config/supabase");

// =========================
// DEMO ATTACK SIMULATOR
// =========================

const runDemoSimulation = async (req, res) => {

  try {

    const {
      session_id,
      mode,
    } = req.body;

    if (!session_id || !mode) {
      return res.status(400).json({
        error:
          "session_id and mode required",
      });
    }

    // =========================
    // DEMO PAYLOADS
    // =========================

    let payload = {};

    switch (mode) {

      // -------------------------
      // NORMAL USER
      // -------------------------

      case "normal":

        payload = {
          cursor_entropy: 0.8,
          typing_latency: 120,
          click_interval: 350,
          navigation_time: 1500,
        };

        break;

      // -------------------------
      // SUSPICIOUS USER
      // -------------------------

      case "suspicious":

        payload = {
          cursor_entropy: 0.4,
          typing_latency: 350,
          click_interval: 120,
          navigation_time: 700,
        };

        break;

      // -------------------------
      // BOT ACTIVITY
      // -------------------------

      case "bot":

        payload = {
          cursor_entropy: 0.1,
          typing_latency: 80,
          click_interval: 40,
          navigation_time: 120,
        };

        break;

      // -------------------------
      // SESSION HIJACK
      // -------------------------

      case "hijack":

        payload = {
          cursor_entropy: 0.2,
          typing_latency: 500,
          click_interval: 60,
          navigation_time: 100,
        };

        break;

      default:

        return res.status(400).json({
          error: "Invalid mode",
        });

    }

    // =========================
    // EMIT DEMO EVENT
    // =========================

    global.io.emit("demo-mode-triggered", {
      session_id,
      mode,
      payload,
    });

    return res.json({
      success: true,
      mode,
      payload,
    });

  } catch (err) {

    console.error(err);

    return res.status(500).json({
      error: "Internal server error",
    });

  }

};

module.exports = {
  runDemoSimulation,
};