const classifyThreat = ({
  cursor_entropy,
  typing_latency,
  click_interval,
  navigation_time,
  trustScore,
}) => {

  // Bot-like behavior
  if (
    cursor_entropy < 0.2 &&
    click_interval < 80
  ) {
    return "Bot Activity";
  }

  // Session hijacking
  if (
    typing_latency > 400 &&
    navigation_time < 300 &&
    trustScore < 70
  ) {
    return "Session Hijacking";
  }

  // Credential misuse
  if (
    trustScore < 75 &&
    typing_latency > 300
  ) {
    return "Credential Misuse";
  }

  // Insider anomaly
  if (
    trustScore < 60 &&
    click_interval < 120
  ) {
    return "Insider Threat";
  }

  return "Low Risk Activity";
};

module.exports = {
  classifyThreat,
};