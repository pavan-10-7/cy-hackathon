import { BehaviorProfile } from "../types/behavior.types";

export class BehaviorAnalyzer {
  analyze(profile: BehaviorProfile) {
    return {
      typingRisk: profile.typing.variance,
      cursorRisk: profile.mouse.linearity,
      entropyRisk: 1 - profile.mouse.entropy,
      navigationRisk: profile.navigation.navigationSpeed,
    };
  }
}