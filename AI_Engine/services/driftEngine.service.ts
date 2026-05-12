import { BehaviorProfile } from "../types/behavior.types";

export class DriftEngine {
  calculateDrift(
    baseline: BehaviorProfile,
    current: BehaviorProfile
  ): number {
    const typingDiff = Math.abs(
      baseline.typing.averageLatency - current.typing.averageLatency
    );

    const mouseDiff = Math.abs(
      baseline.mouse.entropy - current.mouse.entropy
    );

    const navigationDiff = Math.abs(
      baseline.navigation.navigationSpeed -
        current.navigation.navigationSpeed
    );

    return (typingDiff + mouseDiff + navigationDiff) / 3;
  }
}