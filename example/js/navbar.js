export function renderNavbar() {
  const nav = document.createElement("nav");

  nav.innerHTML = `
    <button data-route="home">Home</button>
    <button data-route="gallery">Gallery</button>
    <button data-route="contact">Contact</button>
    <button data-route="fetch">Other photos</button>
    <button data-route="bubbling">Bubbling</button>
  `;

  const spacer = document.createElement("div");
  spacer.className = "nav-spacer";

  document.body.appendChild(nav);
  document.body.appendChild(spacer);
}
