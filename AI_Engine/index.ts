import dotenv from "dotenv";
import { OllamaService } from "./services/ollama.service";
dotenv.config();

import { SimulationEngine } from "./services/simulationEngine.service";
import { BehaviorAnalyzer } from "./services/behaviorAnalyzer.service";
import { AnomalyEngine } from "./services/anomalyEngine.service";
import { TrustEngine } from "./services/trustEngine.service";
import { DriftEngine } from "./services/driftEngine.service";
import { explainabilityPrompt } from "./prompts/explainability.prompt";


async function main() {
  const simulator = new SimulationEngine();
  const analyzer = new BehaviorAnalyzer();
  const anomalyEngine = new AnomalyEngine();
  const trustEngine = new TrustEngine();
  const driftEngine = new DriftEngine();
  const ollama = new OllamaService();

  const baseline = simulator.normalUser();
  const attacker = simulator.hijackerMode();

  analyzer.analyze(attacker);

  const anomalies = anomalyEngine.detect(attacker);

  const trust = trustEngine.updateTrust(anomalies.length);

  const drift = driftEngine.calculateDrift(baseline, attacker);

  console.log("\n===== TRUST ANALYSIS =====");
  console.log("Trust Score:", trust);
  console.log("Drift Score:", drift);
  console.log("Anomalies:", anomalies);

  const prompt = explainabilityPrompt(anomalies);

  try {
    const aiResponse = await ollama.generate(prompt);

    console.log("\n===== AI EXPLANATION =====");
    console.log(aiResponse);
  } catch (err) {
    console.log("Ollama not running yet.");
  }
}

main();