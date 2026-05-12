export function smoothTrustTransition(
  current: number,
  target: number,
  factor: number = 0.1
): number {
  return current + (target - current) * factor;
}