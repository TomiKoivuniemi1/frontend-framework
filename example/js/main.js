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


// --- Vanilla version for comparison ---

// function setupRouting() {
//   document.addEventListener("click", (e) => {
//     if (e.target.dataset.route) {
//       e.preventDefault();
//       const route = e.target.dataset.route;
//       const render = routes[route] || routes["home"];
//       render();
//     }
//   });
// }

// window.addEventListener("DOMContentLoaded", () => {
//   routes.home();
//   setupRouting();
// });

