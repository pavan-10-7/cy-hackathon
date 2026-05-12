const supabase = require("../config/supabase");

const verifySensitiveAction = async (req, res) => {

  try {

    const {
      session_id,
      action_type,
    } = req.body;

    // =========================
    // VALIDATION
    // =========================

    if (!session_id || !action_type) {
      return res.status(400).json({
        error:
          "session_id and action_type required",
      });
    }

    // =========================
    // FETCH SESSION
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
        error: "Invalid session",
      });
    }

    // =========================
    // TRUST ANALYSIS
    // =========================

    const trustScore =
      Number(sessionData.trust_score);

    let verificationRequired = false;

    let actionStatus = "allowed";

    // Low trust = suspicious
    if (trustScore < 70) {
      verificationRequired = true;
      actionStatus = "restricted";
    }

    // =========================
    // STORE ACTION
    // =========================

    await supabase
      .from("sensitive_actions")
      .insert([
        {
          session_id,
          action_type,
          trust_score_at_action: trustScore,
          verification_triggered:
            verificationRequired,
          action_status: actionStatus,
        },
      ]);

    // =========================
    // REALTIME ALERT
    // =========================

    global.io.emit(
      "sensitive-action-alert",
      {
        session_id,
        action_type,
        trust_score: trustScore,
        verification_required:
          verificationRequired,
        action_status: actionStatus,
      }
    );

    // =========================
    // RESPONSE
    // =========================

    return res.json({
      success: true,
      trust_score: trustScore,
      verification_required:
        verificationRequired,
      action_status: actionStatus,
      message:
        verificationRequired
          ? "Additional verification required"
          : "Action allowed",
    });

  } catch (err) {

    console.error(err);

    return res.status(500).json({
      error: "Internal server error",
    });

  }

};

module.exports = {
  verifySensitiveAction,
};