const supabase = require("../config/supabase");

const {
  generateThreatReasons,
} = require("../services/threatService");

const {
  classifyThreat,
} = require("../services/anomalyService");

const trackBehavior = async (req, res) => {

  try {

    // =========================
    // SAFETY FALLBACK
    // =========================

    const body = req.body || {};

    const {
      session_id,
      event_type,
      cursor_speed,
      cursor_entropy,
      typing_latency,
      click_interval,
      navigation_time,
    } = body;

    // =========================
    // VALIDATION
    // =========================

    if (!session_id) {
      return res.status(400).json({
        error: "session_id is required",
      });
    }

    // =========================
    // VERIFY SESSION
    // =========================

    const {
      data: sessionData,
      error: sessionError,
    } = await supabase
      .from("sessions")
      .select("*")
      .eq("id", session_id)
      .single();

    if (sessionError || !sessionData) {
      return res.status(404).json({
        error: "Invalid session_id",
      });
    }

    // =========================
    // STORE BEHAVIOR EVENT
    // =========================

    const {
      error: insertError,
    } = await supabase
      .from("behavior_events")
      .insert([
        {
          session_id,
          event_type,
          cursor_speed,
          cursor_entropy,
          typing_latency,
          click_interval,
          navigation_time,
        },
      ]);

    if (insertError) {
      return res.status(500).json({
        error: insertError.message,
      });
    }

    // =========================
    // TRUST ENGINE
    // =========================

    const previousTrust =
      Number(sessionData.trust_score || 100);

    let trustScore = previousTrust;

    // =========================
    // TRUST PENALTIES
    // =========================

    let penalty = 0;

    // Cursor anomaly
    if (cursor_entropy < 0.3) {
      penalty += 4;
    }

    // Typing anomaly
    if (typing_latency > 300) {
      penalty += 3;
    }

    // Rapid clicking
    if (click_interval < 100) {
      penalty += 2;
    }

    // Suspicious navigation
    if (navigation_time < 500) {
      penalty += 3;
    }

    // Maximum trust decay per event
    trustScore -= Math.min(penalty, 8);

    // =========================
    // TRUST RECOVERY
    // =========================

    if (
      cursor_entropy >= 0.5 &&
      typing_latency <= 250 &&
      click_interval >= 150 &&
      navigation_time >= 700
    ) {
      trustScore += 3;
    }

    // =========================
    // TRUST CLAMPING
    // =========================

    if (trustScore > 100) {
      trustScore = 100;
    }

    // Prevent unrealistic collapse
    if (trustScore < 25) {
      trustScore = 25;
    }

    // =========================
    // SESSION DRIFT DETECTION
    // =========================

    const trustDelta =
      previousTrust - trustScore;

    let driftDetected = false;

    if (trustDelta >= 10) {
      driftDetected = true;
    }

    // =========================
    // SESSION STATE
    // =========================

    let sessionStatus = "active";
    let threatLevel = "low";

    if (trustScore < 80) {
      sessionStatus = "suspicious";
      threatLevel = "medium";
    }

    if (trustScore < 60) {
      sessionStatus = "restricted";
      threatLevel = "high";
    }

    // =========================
    // UPDATE SESSION
    // =========================

    await supabase
      .from("sessions")
      .update({
        trust_score: trustScore,
        session_status: sessionStatus,
        threat_level: threatLevel,
        updated_at: new Date(),
      })
      .eq("id", session_id);

    // =========================
  // STORE TRUST HISTORY
  // =========================

  await supabase
    .from("trust_history")
    .insert([
      {
        session_id,
        previous_trust: previousTrust,
        current_trust: trustScore,
        trust_delta: trustDelta,
        event_type,
      },
    ]);

    // =========================
    // EXPLAINABLE AI
    // =========================

    const reasons =
      generateThreatReasons({
        cursor_entropy,
        typing_latency,
        click_interval,
        navigation_time,
      });

    // =========================
    // THREAT CLASSIFICATION
    // =========================

    const predictedThreat =
      classifyThreat({
        cursor_entropy,
        typing_latency,
        click_interval,
        navigation_time,
        trustScore,
      });

    // =========================
    // ANOMALY DETECTION
    // =========================

    let anomalyDetected = false;

    if (trustScore < 80) {

      anomalyDetected = true;

      await supabase
        .from("anomaly_logs")
        .insert([
          {
            session_id,
            anomaly_score: 100 - trustScore,
            anomaly_reason:
              reasons.join(", "),
            predicted_threat:
              predictedThreat,
          },
        ]);

    }

    // =========================
    // REALTIME EVENTS
    // =========================

    global.io.emit("trust-update", {
      session_id,
      trust_score: trustScore,
      session_status: sessionStatus,
      threat_level: threatLevel,
    });

    // =========================
    // SESSION DRIFT EVENT
    // =========================

    if (driftDetected) {

      global.io.emit("session-drift", {
        session_id,
        previous_trust: previousTrust,
        current_trust: trustScore,
        trust_delta: trustDelta,
        message:
          "Behavioral drift detected",
      });

    }

    // =========================
    // ANOMALY EVENT
    // =========================

    if (anomalyDetected) {

      global.io.emit("anomaly-detected", {
        session_id,
        anomaly_score: 100 - trustScore,
        predicted_threat:
          predictedThreat,
        reasons,
      });

    }

    // =========================
    // SUCCESS RESPONSE
    // =========================

    return res.json({
      success: true,
      trust_score: trustScore,
      previous_trust: previousTrust,
      trust_delta: trustDelta,
      session_status: sessionStatus,
      threat_level: threatLevel,
      anomaly_detected: anomalyDetected,
      predicted_threat: predictedThreat,
      reasons,
    });

  } catch (err) {

    console.error(err);

    return res.status(500).json({
      error: "Internal server error",
    });

  }

};

module.exports = {
  trackBehavior,
};