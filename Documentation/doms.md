# DOM Manipulation Framework (`dompulator`)

## Overview

The `dompulator` makes it easier to work with the DOM. Instead of writing long, repetitive code like `document.createElement` and `appendChild`, you can build and update your page using short, chainable methods.

Each element can be created, styled, filled with content, and appended using clean and readable code.

---

## Installation & Getting Started

Import it from the framework like this:

```js
import { dompulator } from "../framework/index.js";
```

Then start creating elements:

```js
const title = dompulator("h1").setText("Hello!");
document.body.appendChild(title.get());
```

---

## Feature Highlights

### 1. Create Elements

```js
dompulator("div");
```

Creates a new DOM element with the tag you give it.

### 2. Nest Elements

```js
dompulator("div").append(
  dompulator("h1").setText("Title"),
  dompulator("p").setText("Description")
);
```

### 3. Add Event Listeners

```js
dompulator("button")
  .setText("Click Me")
  .on("click", () => console.log("Clicked!"));
```

### 4. Set Attributes & Styles

```js
dompulator("img")
  .setAttr("src", "photo.jpg")
  .setStyle({ width: "200px", borderRadius: "8px" });
```

### 5. Handle Forms & Inputs

```js
dompulator("form")
  .append(
    dompulator("input").setAttr("type", "text"),
    dompulator("button").setText("Submit")
  )
  .on("submit", (e) => {
    e.preventDefault();
    console.log("Form submitted");
  });
```

---

## Example from Project (`home.js`)

Vanilla JavaScript version:

```js
const heading = document.createElement("h1");
heading.textContent = "Photographer Portfolio";
section.appendChild(heading);
```

`dompulator` version:

```js
const heading = dompulator("h1").setText("Photographer Portfolio");
section.appendChild(heading.get());
```

```js
import { dompulator } from "../framework/index.js";
import { renderNavbar } from "./navbar.js";

export function renderHome() {
  document.body.innerHTML = "";
  renderNavbar();

  // Dompulator framework applied here:
  const heading = dompulator("h1").setText("Photographer Portfolio");
  const name = dompulator("p").setText("Name: Steven").setAttr("id", "profile-name");
  const age = dompulator("p").setText("Age: 72").setAttr("id", "profile-age");
  const location = dompulator("p").setText("Location: Moscow").setAttr("id", "profile-location");
  const bio = dompulator("p")
    .setText("I like butterflies...")
    .addClass("photographer-bio");

  const profileImage = dompulator("img")
    .setAttr("src", "img/photographer.jpg")
    .setAttr("alt", "Photographer")
    .setAttr("id", "photographer-image");

  const textContainer = dompulator("div").append(heading, name, age, location, bio);

  const section = dompulator("section")
    .addClass("home-section")
    .append(textContainer, profileImage)
    .get();

  document.body.appendChild(section);
}
```

---

## Comparison

| Feature               | Vanilla JavaScript              | dot-js `dompulator`            |
| --------------------- | ------------------------------- | ------------------------------ |
| Create Elements       | `document.createElement("div")` | `dompulator("div")`            |
| Add attributes/styles | `.setAttribute()` and `.style`  | `.setAttr()` and `.setStyle()` |
| Nesting children      | `.appendChild()`                | `.append()`                    |
| Set content           | `.textContent` or `.innerHTML`  | `.setText()` or `.setHTML()`   |
| Add event listeners   | `addEventListener()`            | `.on()`                        |

---

## Best Practices

* Use `.setText()` for plain content and `.setHTML()` only when needed.
* Always end with `.get()` when inserting into the page.
* Define UI parts (like cards or sections) as functions returning `dompulator()` objects.
* Chain multiple methods for cleaner code.

---

## Summary

`dompulator` is your tool for building DOM trees without pain:

* Less code, more readability
* Everything chainable
* Works great with your components
* Makes plain JavaScript feel like a framework