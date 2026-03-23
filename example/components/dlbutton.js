import { component, StateUpdater } from "../framework/index.js";

export class dlbutton extends component {
  constructor(props) {
    super(props);

    // Unique key per image so states don't clash
    this.storageKey = `downloaded-${this.props.download}`;

    // Use StateUpdater from our framework
    this.stateManager = new StateUpdater(this.storageKey, { downloaded: false });

    // Initialize component state from StateUpdater
    this.state = this.stateManager.getState();

    // React to state changes on all tabs
    this.stateManager.subscribe((newState) => {
      this.state = newState;
      this.render();
    });

    this.el = null; // Track rendered element
  }

  handleClick() {
    this.stateManager.setState({ downloaded: true });
  }

  render() {
    const button = document.createElement("a");
    button.href = this.props.href;
    button.download = this.props.download;
    button.classList.add("download-button");

    button.textContent = this.state.downloaded ? "Downloaded!" : "Download";

    button.addEventListener("click", () => this.handleClick());

    // Replace existing DOM element if necessary
    if (this.el && this.el.parentNode) {
      this.el.parentNode.replaceChild(button, this.el);
    }

    this.el = button;
    return button;
  }
}
