const getLiveThreat = async (req, res) => {
  res.json({
    message: "Live threat route working",
  });
};

const getThreatHistory = async (req, res) => {
  res.json({
    message: "Threat history route working",
  });
};

module.exports = {
  getLiveThreat,
  getThreatHistory,
};