# HTTP Framework

## Overview

The `http` simplifies making network requests. It wraps common `fetch()` usage patterns into reusable functions so you don’t repeat the same logic across your project.

This makes your code cleaner, easier to read, and quicker to write.

---

## Installation & Getting Started

Import the module like this:

```js
import { http } from "../framework/index.js";
```

Then call its methods:

```js
http.get("/api/data").then((data) => {
  console.log(data);
});
```

---

## Features

### `http.get(url, onError)`

Sends a GET request and returns the parsed JSON.

### `http.post(url, data, onError)`

Sends a POST request with a JSON body.

### `http.getRandom(url, onError)`

Fetches an array from the endpoint and returns one random item.

* **url**: string — where to fetch from
* **onError**: function (optional) — called if something goes wrong

---

## Where It's Used in the Project

We don’t have a `backend` in this project. So we simulate a response using `images.json`, which contains a list of image filenames.

In `fetch.js`, we use `http.getRandom` to load one random image into the UI:

```js
const showError = () => {
  image.alt = "Failed to load image";
};

const loadPhoto = () => {
  http.getRandom("/images.json", showError).then((src) => {
    if (src) image.src = src;
  });
};

button.addEventListener("click", loadPhoto);
loadPhoto();
```

This replaces longer fetch seen in vanilla JS.

---

## Comparison

| Feature             | Vanilla JavaScript                 | dot-js `http` module     |
| ------------------- | ---------------------------------- | ------------------------ |
| Basic GET           | `fetch().then(res => res.json())`  | `http.get()`             |
| Error handling      | Repeated `try/catch` or `.catch()` | Optional `onError` param |
| POST request        | Manual config, headers, body       | `http.post()`            |
| Get one random item | Must write filtering and math      | `http.getRandom()`       |
| Reusability         | Rewritten per use case             | Centralized              |

---

## Best Practices

* Use `http.get()` when reading data from any JSON endpoint
* Use `http.post()` to send user input or forms
* Use `http.getRandom()` when selecting one item from a list (like a photo, quote, or question)
* Include an `onError` function for graceful fallbacks

---

## Summary

The `http` utility helps remove repetitive code and makes your projects data loading logic much easier to manage.

* Shorter syntax for requests
* Optional error handling
* Built-in random selector
* Works great with any backend or static file
