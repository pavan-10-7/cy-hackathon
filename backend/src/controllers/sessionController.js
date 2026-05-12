const createSession = async (req, res) => {
  res.json({
    message: "Create session working",
  });
};

const getCurrentSession = async (req, res) => {
  res.json({
    message: "Current session route working",
  });
};

const getSessionHistory = async (req, res) => {
  res.json({
    message: "Session history route working",
  });
};

module.exports = {
  createSession,
  getCurrentSession,
  getSessionHistory,
};