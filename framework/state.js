export class StateUpdater {
  constructor(key, initialState) {
    this.key = key;
    this.listeners = new Set();

    // Initialize from localStorage or default
    const saved = localStorage.getItem(key);
    this.state = saved ? JSON.parse(saved) : initialState;

    // Listen for storage changes from other tabs
    window.addEventListener("storage", (e) => {
      if (e.key === this.key) {
        const newValue = JSON.parse(e.newValue || "null");
        this.state = newValue;
        this.listeners.forEach((listener) => listener(this.state));
      }
    });
  }

  subscribe(listener) {
    this.listeners.add(listener);
  }

  setState(newState) {
    this.state = newState;
    localStorage.setItem(this.key, JSON.stringify(newState));
    // Notify listeners in this tab
    this.listeners.forEach((listener) => listener(this.state));
  }

  getState() {
    return this.state;
  }
}
