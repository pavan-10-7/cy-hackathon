import { smoothTrustTransition } from "../utils/smoothing";

import { TRUST_LIMITS } from "../utils/constants";

export class TrustEngine {
  private currentTrust = 100;

  updateTrust(
    anomalyCount: number,
    recovering: boolean = false
  ): number {

    let targetTrust = 100;

    if (recovering) {
      targetTrust = Math.min(
        this.currentTrust + 8,
        100
      );
    } else {
      targetTrust = Math.max(
        10,
        100 - anomalyCount * 15
      );
    }

    this.currentTrust = smoothTrustTransition(
      this.currentTrust,
      targetTrust,
      0.15
    );

    return Math.round(this.currentTrust);
  }

  determineState(score: number) {
    if (score >= TRUST_LIMITS.STABLE)
      return "stable";

    if (score >= TRUST_LIMITS.DRIFTING)
      return "drifting";

    if (score >= TRUST_LIMITS.SUSPICIOUS)
      return "suspicious";

    return "high_risk";
  }
}