import { routes } from "./routes.js";

function setupRouting() {
  document.addEventListener("click", (e) => {
    if (e.target.dataset.route) {
      e.preventDefault();
      const route = e.target.dataset.route;
      const render = routes[route] || routes["home"];
      render();
    }
  });
}

window.addEventListener("DOMContentLoaded", () => {
  routes.home();
  setupRouting();
});
