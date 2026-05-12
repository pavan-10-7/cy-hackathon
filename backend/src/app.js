const express = require("express");
const cors = require("cors");
const supabase = require("./config/supabase");

const authRoutes = require("./routes/authRoutes");
const sessionRoutes = require("./routes/sessionRoutes");
const behaviorRoutes = require("./routes/behaviorRoutes");
const threatRoutes = require("./routes/threatRoutes");
const actionRoutes = require("./routes/actionRoutes");
const demoRoutes = require("./routes/demoRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/behavior", behaviorRoutes);
app.use("/api/auth", authRoutes);

app.use("/api/session", sessionRoutes);

app.use("/api/behavior", behaviorRoutes);

app.use("/api/threats", threatRoutes);

app.use("/api/actions", actionRoutes);

app.use("/api/demo", demoRoutes);

app.get("/", (req, res) => {
  res.send("TrustShield Backend Running");
});

app.get("/test-db", async (req, res) => {
  const { data, error } = await supabase
    .from("sessions")
    .select("*");

  if (error) {
    return res.status(500).json(error);
  }

  res.json(data);
});

module.exports = app;