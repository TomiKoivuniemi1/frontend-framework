# State Management Framework

## Overview

The `StateUpdater` keeps your data `in sync` across different browser tabs.

It stores state using `localStorage`, and when the state is updated in one tab, other open tabs instantly get the update too.

This is especially useful for things like chat, preferences, or form states.

---

## Installation & Getting Started

Import it from the framework:

```js
import { StateUpdater } from "../framework/index.js";
```

Then create a shared state like this:

```js
const myState = new StateUpdater("my-key", { count: 0 });
```

You can now read, update, and subscribe to this state.

---

## API

### `getState()`

Returns the current value of the state object.

### `setState(newValue)`

Updates the state and writes it to localStorage. All subscribers are notified.

### `subscribe(callback)`

Adds a function that runs whenever the state changes, even from another tab.

---

## Where It's Used in the Project

In the `contact.js` chat page, the framework keeps chat messages updated across tabs:

```js
const chatState = new StateUpdater("chatMessages", []);

chatState.subscribe((messages) => {
  chatbox.innerHTML = "";
  messages.forEach((msg) => appendMessage(msg.sender, msg.text));
});

chatState.setState([...messages, { sender: "You", text: "Hello" }]);
```

This ensures that when one tab sends a message, other tabs instantly show it too.

---

## Comparison

| Feature                      | Vanilla localStorage    | `StateUpdater`                  |
| ---------------------------- | ----------------------- | ------------------------------- |
| Persistent between sessions  | Yes                     | Yes                             |
| Real-time sync across tabs   | Manual refresh needed   | Automatic via `storage` event   |
| Notify subscribers on update | No                      | Yes                             |
| Centralized logic            | Scattered               | Built-in API                    |

---

## Best Practices

* Always give a unique key for each `StateUpdater` instance
* Use `subscribe()` to automatically update the UI
* Use `getState()` when you need the current value
* Use `setState()` when modifying state to trigger re-renders

---

## Summary

`StateUpdater` gives you shared, persistent, and reactive state without complexity.

* Works across tabs
* Reacts instantly to changes
* Lightweight and easy to plug in
* Avoids WebSockets or external libraries