const signup = async (req, res) => {
  res.json({
    message: "Signup route working",
  });
};

const login = async (req, res) => {
  res.json({
    message: "Login route working",
  });
};

module.exports = {
  signup,
  login,
};