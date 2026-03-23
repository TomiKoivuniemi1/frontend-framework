# Event Handling Framework (`Eventizer`)

## Overview

`Eventizer` is the event-handling utility. It helps your buttons, links, and other interactions work even when your page updates after it first loads.

Instead of manually adding listeners to every element using `addEventListener`, `Eventizer` listens once at the top (on the `document`) and only runs your code when the right element is clicked or triggered.

---

## Installation & Getting Started

To use Eventizer in project, import it like this:

```js
import { Eventizer } from "../framework/index.js";
```

Then attach a handler like this:

```js
Eventizer("click", "#myButton", () => {
  console.log("Button clicked!");
});
```

This will call your function whenever an element with the ID `myButton` is clicked.

---

## How It Works

```js
export const Eventizer = (type, selector, cb, { prevent = false, stop = false } = {}) =>
  document.addEventListener(type, (e) => {
    if (e.target.matches(selector)) {
      if (prevent) e.preventDefault();
      if (stop) e.stopPropagation();
      cb(e);
    }
  });
```

* `type`: The event type (like `click`, `submit`, `keydown`)
* `selector`: CSS selector that matches your element
* `cb`: What to do when the event happens
* `prevent`: Optional — calls `preventDefault()`
* `stop`: Optional — calls `stopPropagation()` to stop bubbling

This keeps your event logic clean, and it works no matter when the elements are added to the page.

---

## Where It’s Used in the Project

In the contact page, the `Send` and `Clear` buttons are controlled using `Eventizer`:

```js
Eventizer("click", "#sendMsg", handleSend);
Eventizer("click", "#clearChat", () => {
  chatState.setState([]);
});
```

Meanwhile, a static listener is still used for input key presses:

```js
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    handleSend();
  }
});
```

---

## Bubbling Control Example

This example shows how `Eventizer` can be used to stop bubbling in nested elements.
Go to bubbling.js and replace vanilla code with this, `SAVE` and you will see it's effects on "Bubbling" page:

```js
import { Eventizer } from "../framework/index.js";

export function renderBubbling() {
  document.body.innerHTML = "";

  const parent = document.createElement("div");
  parent.className = "bubbling-parent";
  parent.textContent = "Parent";

  const child = document.createElement("div");
  child.className = "bubbling-child";
  child.textContent = "Child";

  const button = document.createElement("button");
  button.textContent = "Switch to green";

  child.appendChild(button);
  parent.appendChild(child);
  document.body.appendChild(parent);

  // Prevent event from bubbling to parent
  Eventizer("click", ".bubbling-child button", () => {
    child.classList.add("green-bg");
  }, { stop: true });

  // Still active for parent clicks
  Eventizer("click", ".bubbling-parent", () => {
    parent.classList.add("green-bg");
  });
}
```

---

## Comparison

| Feature                 | Vanilla JavaScript | dot-js Eventizer           |
| ----------------------- | ------------------ | -------------------------- |
| Works after DOM changes | No                 | Yes                        |
| One central setup       | No                 | Yes                        |
| Prevent bubbling        | Manual             | Built-in with `{ stop }`   |
| Prevent default         | Manual             | Built-in with `{ prevent }`|

---

## Best Practices

* Use Eventizer for dynamic UI (Messages, image cards, buttons that might get replaced)
* Still use `addEventListener` for static elements like inputs, where delegation isn’t needed
* Use simple, specific selectors (like `#sendMsg`, `.saveBtn`, or `[data-action="submit"]`)
* Do not delegate to too broad a scope (e.g., avoid `div` or `body`)
* Use `{ stop: true }` or `{ prevent: true }` when needed to control bubbling or block default form actions

---

## Summary

`Eventizer` keeps your interactions working without extra effort. Even if your app updates part of the page, your buttons and actions stay functional. It’s designed to be:

* Easy to use
* Reactive to DOM changes
* Capable of handling bubbling and default behaviors
