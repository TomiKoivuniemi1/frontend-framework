# dot-js Frontend Framework

This is a `Custom frontend framework` built from scratch and a `working example project` that demonstrates how the framework can be applied.
The example project is about a photographer's portfolio and his butterfly gallery.

There is a `vanilla version`  of the same project without any framework usage included, to allow direct comparisons (Run both on different browsers and compare for example how the page reacts to changes done on other tab of the same page etc) or you can apply testing there.

The example project uses the framework just `partially` — each page demonstrates a specific part of the framework (DOM handling, routing, components, etc.), rather than applying everything all at once. This keeps each frameworks behavior clear for reviewers (And the team).

> Bonus/extras from the review points are ` not implemented!`.

---

## Getting Started

### How to run the project

```bash
1. Clone the repository
   git clone https://gitea.koodsisu.fi/pedroaloyllinas/frontend-framework
   cd frontend-framework

2. Create a symlink to the framework (Only needed if the folder structure has changed)
   cd example
   ln -s ../framework framework

3. Install dependencies
   npm install

4. Start the server (choose one):
   npx serve example           # Project with our framework applied
   npx serve example-vanilla   # Project done purely with Vanilla JS!

5. Open your browser at:
   http://localhost:3000
```

---

## Documentation

All framework modules are documented under the `documentation/` folder:

* [Component](https://gitea.koodsisu.fi/pedroaloyllinas/frontend-framework/src/branch/main/Documentation/Components.md)
* [DOM Manipulation](https://gitea.koodsisu.fi/pedroaloyllinas/frontend-framework/src/branch/main/Documentation/doms.md)
* [Event Handling](https://gitea.koodsisu.fi/pedroaloyllinas/frontend-framework/src/branch/main/Documentation/Events.md)
* [HTTP](https://gitea.koodsisu.fi/pedroaloyllinas/frontend-framework/src/branch/main/Documentation/https.md)
* [Routing](https://gitea.koodsisu.fi/pedroaloyllinas/frontend-framework/src/branch/main/Documentation/Routes.md)
* [State Management](https://gitea.koodsisu.fi/pedroaloyllinas/frontend-framework/src/branch/main/Documentation/States.md)

Each document explains:

* What the feature does
* How to use it
* Real examples from the project
* Comparison to vanilla JavaScript

---

# Review Checklist

| Requirement                                             | Vanilla JS | Our framework | Status |
| ------------------------------------------------------- | ---------- | ------------- | ------ |
| Store & update application state between sessions       | Yes        | StateUpdater  | Done   |
| Share state between elements                            | Manual     | Component     | Done   |
| Share state between pages                               | Manual     | StateUpdater  | Done   |
| Control the URL (routing)                               | No         | RouteTracker  | Done   |
| Application state changes based on the URL              | No         | RouteTracker  | Done   |
| Elements can be created                                 | Yes        | dompulator    | Done   |
| Elements can be nested in other elements                | Yes        | dompulator    | Done   |
| System for adding/manipulating styles and attributes    | Yes        | dompulator    | Done   |
| Handle user input and form submissions                  | Yes        | Eventizer     | Done   |
| Reusable component architecture                         | No         | Component     | Done   |
| Event listeners can be registered when elements render  | No         | Eventizer     | Done   |
| Event handling delegated to parent elements             | No         | Eventizer     | Done   |
| Prevents default browser behaviour and event bubbling   | No         | Eventizer     | Done   |
| Does not just reimplement `addEventListener`            | No         | Eventizer     | Done   |
| Implemented without other frontend frameworks/libraries | Yes        | Yes           | Done   |
| Implemented as a framework convention (not just a lib)  | No         | Yes           | Done   |
