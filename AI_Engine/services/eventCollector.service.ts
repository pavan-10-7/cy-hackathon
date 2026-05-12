import { BehaviorProfile } from "../types/behavior.types";

export class EventCollector {
  private typingIntervals: number[] = [];

  private mousePositions: {
    x: number;
    y: number;
    time: number;
  }[] = [];

  private navigationEvents: number[] = [];

  addTypingInterval(interval: number) {
    this.typingIntervals.push(interval);
  }

  addMousePosition(x: number, y: number) {
    this.mousePositions.push({
      x,
      y,
      time: Date.now(),
    });

    // Prevent memory overflow
    if (this.mousePositions.length > 200) {
      this.mousePositions.shift();
    }
  }

  addNavigationEvent() {
    this.navigationEvents.push(Date.now());

    // Keep only recent events
    this.navigationEvents = this.navigationEvents.filter(
      (time) => Date.now() - time < 30000
    );
  }

  getBehaviorSnapshot(): BehaviorProfile {
    const avgTyping =
      this.typingIntervals.reduce((a, b) => a + b, 0) /
      Math.max(this.typingIntervals.length, 1);

    const typingVariance =
      this.calculateVariance(this.typingIntervals);

    const entropy = this.calculateMouseEntropy();

    return {
      typing: {
        averageLatency: avgTyping,
        variance: typingVariance,
        hesitationScore: avgTyping > 250 ? 0.7 : 0.2,
      },

      mouse: {
        movementSpeed: this.calculateMouseSpeed(),
        linearity: this.calculateLinearity(),
        entropy,
      },

      navigation: {
        tabSwitchRate: this.navigationEvents.length,
        clickFrequency: this.navigationEvents.length,
        navigationSpeed: this.navigationEvents.length * 10,
      },
    };
  }

  private calculateVariance(values: number[]): number {
    if (values.length === 0) return 0;

    const avg =
      values.reduce((a, b) => a + b, 0) / values.length;

    const variance =
      values.reduce(
        (sum, value) =>
          sum + Math.pow(value - avg, 2),
        0
      ) / values.length;

    return variance / 10000;
  }

  private calculateMouseEntropy(): number {
    if (this.mousePositions.length < 2) return 1;

    let changes = 0;

    for (let i = 1; i < this.mousePositions.length; i++) {
      const dx =
        this.mousePositions[i].x -
        this.mousePositions[i - 1].x;

      const dy =
        this.mousePositions[i].y -
        this.mousePositions[i - 1].y;

      if (Math.abs(dx) > 5 && Math.abs(dy) > 5) {
        changes++;
      }
    }

    return Math.min(
      changes / this.mousePositions.length,
      1
    );
  }

  private calculateMouseSpeed(): number {
    if (this.mousePositions.length < 2) return 0;

    const first = this.mousePositions[0];
    const last =
      this.mousePositions[this.mousePositions.length - 1];

    const distance = Math.sqrt(
      Math.pow(last.x - first.x, 2) +
        Math.pow(last.y - first.y, 2)
    );

    const time = Math.max(last.time - first.time, 1);

    return distance / time;
  }

  private calculateLinearity(): number {
    if (this.mousePositions.length < 3) return 0.5;

    let straightMoves = 0;

    for (let i = 2; i < this.mousePositions.length; i++) {
      const p1 = this.mousePositions[i - 2];
      const p2 = this.mousePositions[i - 1];
      const p3 = this.mousePositions[i];

      const dx1 = p2.x - p1.x;
      const dy1 = p2.y - p1.y;

      const dx2 = p3.x - p2.x;
      const dy2 = p3.y - p2.y;

      const similarity =
        Math.abs(dx1 - dx2) +
        Math.abs(dy1 - dy2);

      if (similarity < 5) {
        straightMoves++;
      }
    }

    return straightMoves / this.mousePositions.length;
  }
}