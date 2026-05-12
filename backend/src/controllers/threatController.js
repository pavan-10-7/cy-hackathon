const supabase = require("../config/supabase");

// =========================
// LIVE THREAT DATA
// =========================

const getLiveThreat = async (req, res) => {

  try {

    const { sessionId } = req.params;

    // Current session
    const {
      data: sessionData,
      error: sessionError,
    } = await supabase
      .from("sessions")
      .select("*")
      .eq("id", sessionId)
      .single();

    if (sessionError || !sessionData) {
      return res.status(404).json({
        error: "Session not found",
      });
    }

    // Latest anomaly
    const {
      data: anomalyData,
    } = await supabase
      .from("anomaly_logs")
      .select("*")
      .eq("session_id", sessionId)
      .order("created_at", {
        ascending: false,
      })
      .limit(1);

    return res.json({
      success: true,
      session: sessionData,
      latest_anomaly:
        anomalyData?.[0] || null,
    });

  } catch (err) {

    console.error(err);

    return res.status(500).json({
      error: "Internal server error",
    });

  }

};

// =========================
// THREAT HISTORY
// =========================

const getThreatHistory = async (req, res) => {

  try {

    const { sessionId } = req.params;

    // Trust timeline
    const {
      data: trustTimeline,
    } = await supabase
      .from("trust_history")
      .select("*")
      .eq("session_id", sessionId)
      .order("created_at", {
        ascending: true,
      });

    // Anomaly timeline
    const {
      data: anomalies,
    } = await supabase
      .from("anomaly_logs")
      .select("*")
      .eq("session_id", sessionId)
      .order("created_at", {
        ascending: true,
      });

    // Sensitive actions
    const {
      data: actions,
    } = await supabase
      .from("sensitive_actions")
      .select("*")
      .eq("session_id", sessionId)
      .order("created_at", {
        ascending: true,
      });

    return res.json({
      success: true,

      trust_timeline:
        trustTimeline || [],

      anomaly_timeline:
        anomalies || [],

      sensitive_actions:
        actions || [],
    });

  } catch (err) {

    console.error(err);

    return res.status(500).json({
      error: "Internal server error",
    });

  }

};

module.exports = {
  getLiveThreat,
  getThreatHistory,
};