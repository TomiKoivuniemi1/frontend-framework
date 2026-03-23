export const RouteTracker = {
  init(routes) {
    const path = window.location.hash.replace("#", "") || "home";
    const render = routes[path] || routes.home;
    render();

    // Listen for hash changes 
    window.addEventListener("hashchange", () => {
      // Recalculate the current path on hash change
      const path = window.location.hash.replace("#", "") || "home";
      const render = routes[path] || routes.home;
      render(); // Re-render the appropriate route
    });
  },

  // Navigate to a new route
  navigate(path) {
    window.location.hash = path;
  },
};
