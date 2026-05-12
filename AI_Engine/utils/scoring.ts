export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function normalize(value: number, max: number): number {
  return Math.min(value / max, 1);
}