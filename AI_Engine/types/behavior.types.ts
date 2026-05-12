export interface TypingMetrics {
  averageLatency: number;
  variance: number;
  hesitationScore: number;
}

export interface MouseMetrics {
  movementSpeed: number;
  linearity: number;
  entropy: number;
}

export interface NavigationMetrics {
  tabSwitchRate: number;
  clickFrequency: number;
  navigationSpeed: number;
}

export interface BehaviorProfile {
  typing: TypingMetrics;
  mouse: MouseMetrics;
  navigation: NavigationMetrics;
}