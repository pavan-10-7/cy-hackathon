export class NavigationTracker {

  private navigationEvents:
    number[] = [];

  trackNavigation() {

    this.navigationEvents.push(
      Date.now()
    );

    if (
      this.navigationEvents.length > 100
    ) {
      this.navigationEvents.shift();
    }
  }

  getMetrics() {

    const recentEvents =
      this.navigationEvents.filter(
        (time) =>
          Date.now() - time < 10000
      );

    return {

      tabSwitchRate:
        recentEvents.length,

      clickFrequency:
        recentEvents.length,

      navigationSpeed:
        recentEvents.length * 10,

    };
  }
}