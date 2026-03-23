export class component {
  constructor(props) {
    this.props = props;  // external settings passed into the component by its parent
    this.state = {};     // internal changing data by the component itself
  }
  setState(newState) {
    this.state = { ...this.state, ...newState };
    this.render();  // re-render when state changes
  }
  render() {}
}