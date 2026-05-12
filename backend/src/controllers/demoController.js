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

// =========================
// AUTO ATTACK PLAYBACK
// =========================

const runAttackPlayback = async (req, res) => {

  try {

    const { session_id } = req.body;

    if (!session_id) {
      return res.status(400).json({
        error: "session_id required",
      });
    }

    // =========================
    // PLAYBACK SEQUENCE
    // =========================

    const playback = [

      // NORMAL
      {
        delay: 1000,

        trust_score: 100,

        session_status: "active",

        threat_level: "low",

        predicted_threat:
          "Low Risk Activity",

        reasons: [
          "Behavior appears normal",
        ],
      },

      // SLIGHT ANOMALY
      {
        delay: 3000,

        trust_score: 88,

        session_status: "active",

        threat_level: "low",

        predicted_threat:
          "Credential Misuse",

        reasons: [
          "Typing rhythm inconsistency detected",
        ],
      },

      // DRIFT DETECTED
      {
        delay: 5000,

        trust_score: 74,

        session_status: "suspicious",

        threat_level: "medium",

        predicted_threat:
          "Session Hijacking",

        reasons: [
          "Behavioral drift detected",
          "Suspicious navigation flow detected",
        ],
      },

      // HIGH RISK
      {
        delay: 7000,

        trust_score: 61,

        session_status: "restricted",

        threat_level: "high",

        predicted_threat:
          "Bot Activity",

        reasons: [
          "Rapid interaction spikes detected",
          "Abnormal cursor movement detected",
        ],
      },

      // FINAL RESTRICTION
      {
        delay: 9000,

        trust_score: 48,

        session_status: "restricted",

        threat_level: "high",

        predicted_threat:
          "Session Hijacking",

        reasons: [
          "Critical trust degradation detected",
          "Sensitive action blocked",
        ],
      },

    ];

    // =========================
    // EXECUTE PLAYBACK
    // =========================

    playback.forEach((step) => {

      setTimeout(() => {

        // Trust update
        global.io.emit(
          "trust-update",
          {
            session_id,
            trust_score:
              step.trust_score,
            session_status:
              step.session_status,
            threat_level:
              step.threat_level,
          }
        );

        // Anomaly event
        global.io.emit(
          "anomaly-detected",
          {
            session_id,
            anomaly_score:
              100 - step.trust_score,
            predicted_threat:
              step.predicted_threat,
            reasons:
              step.reasons,
          }
        );

        // Drift detection
        if (
          step.trust_score < 80
        ) {

          global.io.emit(
            "session-drift",
            {
              session_id,
              current_trust:
                step.trust_score,
              message:
                "Behavioral drift detected",
            }
          );

        }

        // Sensitive action escalation
        if (
          step.trust_score < 60
        ) {

          global.io.emit(
            "sensitive-action-alert",
            {
              session_id,
              action_type:
                "export_data",
              verification_required:
                true,
              action_status:
                "restricted",
            }
          );

        }

      }, step.delay);

    });

    return res.json({
      success: true,
      message:
        "Attack playback started",
    });

  } catch (err) {

    console.error(err);

    return res.status(500).json({
      error: "Internal server error",
    });

  }

};

// =========================
// RESET SESSION
// =========================

const resetDemoSession = async (req, res) => {

  try {

    const { session_id } = req.body;

    if (!session_id) {
      return res.status(400).json({
        error: "session_id required",
      });
    }

    // Reset DB session
    await supabase
      .from("sessions")
      .update({
        trust_score: 100,
        session_status: "active",
        threat_level: "low",
      })
      .eq("id", session_id);

    // Emit realtime update
    global.io.emit("trust-update", {
      session_id,
      trust_score: 100,
      session_status: "active",
      threat_level: "low",
    });

    return res.json({
      success: true,
      message: "Session reset successful",
    });

  } catch (err) {

    console.error(err);

    return res.status(500).json({
      error: "Internal server error",
    });

  }

};

// =========================
// FORCE LOCKDOWN
// =========================

const forceLockdown = async (req, res) => {

  try {

    const { session_id } = req.body;

    if (!session_id) {
      return res.status(400).json({
        error: "session_id required",
      });
    }

    await supabase
      .from("sessions")
      .update({
        trust_score: 35,
        session_status: "restricted",
        threat_level: "high",
      })
      .eq("id", session_id);

    global.io.emit("trust-update", {
      session_id,
      trust_score: 35,
      session_status: "restricted",
      threat_level: "high",
    });

    global.io.emit("anomaly-detected", {
      session_id,
      anomaly_score: 65,
      predicted_threat:
        "Critical Threat Escalation",
      reasons: [
        "Manual security lockdown triggered",
      ],
    });

    return res.json({
      success: true,
      message: "System lockdown activated",
    });

  } catch (err) {

    console.error(err);

    return res.status(500).json({
      error: "Internal server error",
    });

  }

};

// =========================
// TRUST RECOVERY MODE
// =========================

const restoreTrust = async (req, res) => {

  try {

    const { session_id } = req.body;

    if (!session_id) {
      return res.status(400).json({
        error: "session_id required",
      });
    }

    let trust = 40;

    const recoverySteps = [
      50,
      62,
      74,
      86,
      95,
    ];

    recoverySteps.forEach((score, index) => {

      setTimeout(() => {

        global.io.emit("trust-update", {
          session_id,
          trust_score: score,
          session_status:
            score >= 80
              ? "active"
              : "suspicious",
          threat_level:
            score >= 80
              ? "low"
              : "medium",
        });

      }, index * 2000);

    });

    return res.json({
      success: true,
      message:
        "Trust restoration initiated",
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
  runAttackPlayback,
  resetDemoSession,
  forceLockdown,
  restoreTrust,
};