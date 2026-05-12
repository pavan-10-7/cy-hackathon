import { BehaviorProfile } from "../types/behavior.types";

export class SimulationEngine {
  normalUser(): BehaviorProfile {
    return {
      typing: {
        averageLatency: 180,
        variance: 0.2,
        hesitationScore: 0.3,
      },

      mouse: {
        movementSpeed: 45,
        linearity: 0.3,
        entropy: 0.8,
      },

      navigation: {
        tabSwitchRate: 2,
        clickFrequency: 3,
        navigationSpeed: 30,
      },
    };
  }

  hijackerMode(): BehaviorProfile {
    return {
      typing: {
        averageLatency: 60,
        variance: 0.9,
        hesitationScore: 0.1,
      },

      mouse: {
        movementSpeed: 95,
        linearity: 0.95,
        entropy: 0.15,
      },

      navigation: {
        tabSwitchRate: 12,
        clickFrequency: 15,
        navigationSpeed: 95,
      },
    };
  }

  botActivity(): BehaviorProfile {
    return {
      typing: {
        averageLatency: 25,
        variance: 0.02,
        hesitationScore: 0.0,
      },

      mouse: {
        movementSpeed: 100,
        linearity: 0.99,
        entropy: 0.05,
      },

      navigation: {
        tabSwitchRate: 20,
        clickFrequency: 25,
        navigationSpeed: 100,
      },
    };
  }

  recoveryMode(): BehaviorProfile {
    return {
      typing: {
        averageLatency: 170,
        variance: 0.25,
        hesitationScore: 0.35,
      },

      mouse: {
        movementSpeed: 50,
        linearity: 0.35,
        entropy: 0.75,
      },

      navigation: {
        tabSwitchRate: 3,
        clickFrequency: 4,
        navigationSpeed: 35,
      },
    };
  }
}