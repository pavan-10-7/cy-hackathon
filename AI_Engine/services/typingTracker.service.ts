export class TypingTracker {

  private lastKeyTime = 0;

  private intervals: number[] = [];

  trackKeyPress() {

    const now = Date.now();

    if (this.lastKeyTime !== 0) {

      const interval =
        now - this.lastKeyTime;

      this.intervals.push(interval);

      if (this.intervals.length > 50) {
        this.intervals.shift();
      }
    }

    this.lastKeyTime = now;
  }

  getMetrics() {

    if (this.intervals.length === 0) {

      return {
        averageLatency: 0,
        variance: 0,
        hesitationScore: 0,
      };
    }

    const averageLatency =
      this.intervals.reduce(
        (a, b) => a + b,
        0
      ) / this.intervals.length;

    const variance =
      this.intervals.reduce(
        (sum, val) =>
          sum + Math.pow(
            val - averageLatency,
            2
          ),
        0
      ) / this.intervals.length;

    return {

      averageLatency,

      variance: variance / 10000,

      hesitationScore:
        averageLatency > 250
          ? 0.7
          : 0.2,

    };
  }
}