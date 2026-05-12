export class RecoveryEngine {
  recoverTrust(
    currentTrust: number,
    stableBehaviorDetected: boolean
  ): number {
    if (!stableBehaviorDetected) {
      return currentTrust;
    }

    return Math.min(currentTrust + 4, 100);
  }
}