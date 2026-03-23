# Component Framework

## Overview

The `Component` helps you build your app out of reusable building blocks, instead of repeating long HTML and JavaScript every time. Each block is called a **component**.

Every component is:

* Self-contained (has its own logic, HTML, and state)
* Reusable (you can use the same one many times)
* Reactive (it updates when its state changes)

---

## Installation & Getting Started

To use components, import the system like this:

```js
import { component } from "../framework/index.js";
```

Then create your own component by extending the `component` class:

```js
export class MyButton extends component {
  constructor(props) {
    super(props);
    this.state = { clicked: false };
  }

  render() {
    const btn = document.createElement("button");
    btn.textContent = this.state.clicked ? "Clicked!" : "Click me";
    btn.addEventListener("click", () => this.setState({ clicked: true }));
    return btn;
  }
}
```

After creating your button file (like `mybutton.js`), you must **import it** inside project where you want to use it:

```js
import { MyButton } from "./components/mybutton.js";
const btn = new MyButton({}).render();
document.body.appendChild(btn);
```

---

## Building a Component File (Example of `dlbutton.js` in the project)

Here’s how you build a component in its own file, using both `component` and `StateUpdater` from the framework:

```js
import { component, StateUpdater } from "../framework/index.js";

export class dlbutton extends component {
  constructor(props) {
    super(props);

    this.storageKey = `downloaded-${this.props.download}`;
    this.stateManager = new StateUpdater(this.storageKey, { downloaded: false });
    this.state = this.stateManager.getState();

    this.stateManager.subscribe((newState) => {
      this.state = newState;
      this.render();
    });

    this.el = null;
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

    if (this.el && this.el.parentNode) {
      this.el.parentNode.replaceChild(button, this.el);
    }

    this.el = button;
    return button;
  }
}
```

---

## Where is it used in the project:

In the image gallery page, we use the download button component like this:

```js
import { dlbutton } from "../components/dlbutton.js";

export function renderGallery() {
  const imageSources = [
    "img/gallery1.jpeg",
    "img/gallery2.jpeg"
  ];

  imageSources.forEach((src, index) => {
    const downloadBtn = new dlbutton({
      href: src,
      download: `gallery${index + 1}.jpg`,
    }).render();

    // Append downloadBtn to the page
  });
}
```

### Comparison

| Feature                  | Vanilla JavaScript              | dot-js Component Framework                 |
| ------------------------ | ------------------------------- | ------------------------------------------ |
| Logic reuse              | Must duplicate manually         | Handled in one place                       |
| Dynamic updates          | Manual DOM updates              | Auto re-renders with `setState()`          |
| Props + State support    | Must write own handling         | Built-in via `this.props` and `this.state` |
| Readability & separation | HTML, JS, and logic often split | All inside one small reusable unit         |

---

## Best Practices

* Use `props` to pass external data.
* Keep logic and rendering in `render()`.
* Use `setState()` to update only what's needed.
* Return raw elements to be inserted in the page.
* Use `.render()` when calling a component in your page logic.
* Always remember to import your component before using it in other files.

---

## Summary

This system makes your code easier to manage by letting you build everything out of simple, reusable pieces that update themselves.

* Build once, reuse everywhere
* Easy to update with state
* Cleaner than mixing HTML and JS everywhere