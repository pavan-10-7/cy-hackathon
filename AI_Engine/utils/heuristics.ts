export function detectLinearCursorMovement(linearity: number): boolean {
  return linearity > 0.85;
}

export function detectRapidNavigation(speed: number): boolean {
  return speed > 80;
}

export function detectLowEntropy(entropy: number): boolean {
  return entropy < 0.3;
}

export function detectAbnormalTyping(variance: number): boolean {
  return variance > 0.7;
}