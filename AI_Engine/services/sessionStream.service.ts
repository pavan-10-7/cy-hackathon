import { EventCollector } from "./eventCollector.service";

import { BehaviorAnalyzer } from "./behaviorAnalyzer.service";

import { AnomalyEngine } from "./anomalyEngine.service";

import { TrustEngine } from "./trustEngine.service";

import { RecoveryEngine } from "./recoveryEngine.service";

export class SessionStreamService {

  private collector = new EventCollector();

  private analyzer = new BehaviorAnalyzer();

  private anomalyEngine = new AnomalyEngine();

  private trustEngine = new TrustEngine();

  private recoveryEngine = new RecoveryEngine();

  processSession() {

    const behavior =
      this.collector.getBehaviorSnapshot();

    const analysis =
      this.analyzer.analyze(behavior);

    const anomalies =
      this.anomalyEngine.detect(behavior);

    const stableBehavior =
      anomalies.length <= 1;

    let trust =
      this.trustEngine.updateTrust(
        anomalies.length,
        stableBehavior
      );

    trust =
      this.recoveryEngine.recoverTrust(
        trust,
        stableBehavior
      );

    const state =
      this.trustEngine.determineState(trust);

    return {
      behavior,
      analysis,
      anomalies,
      trust,
      state,
      timestamp: new Date().toISOString(),
    };
  }

  getCollector() {
    return this.collector;
  }
}