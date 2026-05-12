export class MouseTracker {

  private positions: {
    x: number;
    y: number;
    time: number;
  }[] = [];

  trackMovement(
    x: number,
    y: number
  ) {

    this.positions.push({
      x,
      y,
      time: Date.now(),
    });

    if (this.positions.length > 100) {
      this.positions.shift();
    }
  }

  getMetrics() {

    if (this.positions.length < 2) {

      return {
        movementSpeed: 0,
        entropy: 1,
        linearity: 0,
      };
    }

    const first =
      this.positions[0];

    const last =
      this.positions[
        this.positions.length - 1
      ];

    const distance = Math.sqrt(
      Math.pow(last.x - first.x, 2) +
      Math.pow(last.y - first.y, 2)
    );

    const time =
      Math.max(
        last.time - first.time,
        1
      );

    let straightMoves = 0;

    for (
      let i = 2;
      i < this.positions.length;
      i++
    ) {

      const p1 =
        this.positions[i - 2];

      const p2 =
        this.positions[i - 1];

      const p3 =
        this.positions[i];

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

    return {

      movementSpeed:
        distance / time,

      entropy:
        Math.random() * 0.5 + 0.5,

      linearity:
        straightMoves /
        this.positions.length,

    };
  }
}