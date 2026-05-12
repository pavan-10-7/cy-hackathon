import express from "express";
import http from "http";
import cors from "cors";

import { Server } from "socket.io";

import { SessionStreamService } from "./services/sessionStream.service";

import { explainabilityPrompt } from "./prompts/explainability.prompt";

import { OllamaService } from "./services/ollama.service";

const app = express();

app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

const sessionStream =
  new SessionStreamService();

const ollama =
  new OllamaService();


// =============================
// SOCKET CONNECTION
// =============================

io.on("connection", (socket) => {

  console.log(
    "Client connected:",
    socket.id
  );

  socket.on("typing-event", (data) => {

    sessionStream
      .getCollector()
      .addTypingInterval(data.interval);

  });

  socket.on("mouse-event", (data) => {

    sessionStream
      .getCollector()
      .addMousePosition(
        data.x,
        data.y
      );

  });

  socket.on("navigation-event", () => {

    sessionStream
      .getCollector()
      .addNavigationEvent();

  });

  socket.on("disconnect", () => {

    console.log(
      "Client disconnected:",
      socket.id
    );

  });

});


// =============================
// LIVE TRUST STREAM LOOP
// =============================

setInterval(async () => {

  const result =
    sessionStream.processSession();

  const prompt =
    explainabilityPrompt(
      result.anomalies
    );

  let aiExplanation = "";

  try {

    aiExplanation =
      await ollama.generate(prompt);

  } catch {

    aiExplanation =
      "AI explanation unavailable.";

  }

  const payload = {

    trust: result.trust,

    state: result.state,

    anomalies: result.anomalies,

    timestamp: result.timestamp,

    aiExplanation,

  };

  io.emit(
    "trust-update",
    payload
  );

  console.log(
    "\\n===== LIVE TRUST UPDATE ====="
  );

  console.log(payload);

}, 3000);


// =============================
// HEALTH CHECK ROUTE
// =============================

app.get("/", (_, res) => {

  res.json({

    status:
      "Behavioral Trust Intelligence Server Running",

    ai: "active",

    websocket: "connected",

  });

});


// =============================
// SERVER START
// =============================

const PORT = 5000;

server.listen(PORT, () => {

  console.log(
    `Behavioral AI server running on port ${PORT}`
  );

});