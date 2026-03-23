# Routing Framework

## Overview

The `RouteTracker` module enables `client-side routing`. It makes your project behave like a single-page application (SPA), where navigating between views doesn’t reload the entire page.

It also ensures the correct view is loaded even when you `refresh` the page or ` duplicate` the tab.

---

## Installation & Getting Started

Import the module into your main script:

```js
import { RouteTracker } from "../framework/index.js";
```

Then use it like this:

```js
import { routes } from "./routes.js";

window.addEventListener("DOMContentLoaded", () => {
  RouteTracker.init(routes);
});
```

Use `data-route` on your buttons:

```html
<button data-route="contact">Contact</button>
```

These don’t cause page reloads. The router intercepts the click and loads the right view.

---

## How It Works

The router checks `window.location.hash` and runs the correct render function from the routes map.

Example setup:

```js
export const routes = {
  home: renderHome,
  gallery: renderGallery,
  contact: renderContact,
  fetch: renderFetch,
};
```

When a user clicks a button with `data-route="contact"`, it triggers:

```js
RouteTracker.navigate("contact");
```

The `RouteTracker` module handles:

* Reading the current hash (For example `#home`)
* Updating the view when the hash changes
* Switching views without full reloads

---

## Where It's Used in the Project

In `main.js`, the routing system is wired up like this:

```js
import { routes } from "./routes.js";
import { RouteTracker } from "../framework/index.js";

function setupRouting() {
  document.addEventListener("click", (e) => {
    if (e.target.dataset.route) {
      e.preventDefault();
      RouteTracker.navigate(e.target.dataset.route);
    }
  });
}

window.addEventListener("DOMContentLoaded", () => {
  RouteTracker.init(routes);
  setupRouting();
});
```

---

## Comparison

| Feature                        | Vanilla JavaScript | dot-js `RouteTracker`     |
| ------------------------------ | ------------------ | ------------------------- |
| Routing via hash               | Manual setup       | Built-in                  |
| Handles refresh or tab reload  | No                 | Yes                       |
| Triggers render on hash change | No                 | Yes                       |
| Works with `data-route`        | No                 | Yes                       |

---

## Best Practices

* Define all views (render functions) in a central `routes.js`
* Use consistent names for route keys and `data-route` values
* Always prevent default link behavior if using router-controlled buttons
* Keep route handling logic separated from UI rendering

---

## Summary

The `RouteTracker` keeps your app view consistent across refreshes, tab changes, or user clicks — without reloading the page.

* Clean navigation
* Works with `data-route`
* No full-page reloads
* Easy to plug in and extend
