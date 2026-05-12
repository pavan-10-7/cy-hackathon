import {
  detectAbnormalTyping,
  detectLinearCursorMovement,
  detectLowEntropy,
  detectRapidNavigation,
} from "../utils/heuristics";

import { BehaviorProfile } from "../types/behavior.types";

export class AnomalyEngine {
  detect(profile: BehaviorProfile): string[] {
    const anomalies: string[] = [];

    if (detectAbnormalTyping(profile.typing.variance)) {
      anomalies.push("Inconsistent typing rhythm");
    }

    if (detectLinearCursorMovement(profile.mouse.linearity)) {
      anomalies.push("Highly linear cursor movement");
    }

    if (detectLowEntropy(profile.mouse.entropy)) {
      anomalies.push("Low interaction entropy");
    }

    if (detectRapidNavigation(profile.navigation.navigationSpeed)) {
      anomalies.push("Rapid navigation flow");
    }

    return anomalies;
  }
}