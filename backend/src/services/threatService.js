const generateThreatReasons = ({
  cursor_entropy,
  typing_latency,
  click_interval,
  navigation_time,
}) => {

  const reasons = [];

  // Cursor behavior
  if (cursor_entropy < 0.3) {
    reasons.push(
      "Abnormal cursor movement detected"
    );
  }

  // Typing behavior
  if (typing_latency > 300) {
    reasons.push(
      "Typing rhythm inconsistency detected"
    );
  }

  // Clicking behavior
  if (click_interval < 100) {
    reasons.push(
      "Rapid interaction spikes detected"
    );
  }

  // Navigation behavior
  if (navigation_time < 500) {
    reasons.push(
      "Suspicious navigation flow detected"
    );
  }

  // No anomalies
  if (reasons.length === 0) {
    reasons.push(
      "Behavior appears normal"
    );
  }

  return reasons;
};

module.exports = {
  generateThreatReasons,
};