import { renderNavbar } from "./navbar.js";
import { http } from "../framework/index.js";

export function renderFetch() {
  document.body.innerHTML = "";
  renderNavbar();

  const section = document.createElement("section");
  section.classList.add("fetch-section");

  const title = document.createElement("h2");
  title.textContent = "Want to see more photos? Click the button!";
  section.appendChild(title);

  const image = document.createElement("img");
  image.alt = "Random photo";
  section.appendChild(image);

  const button = document.createElement("button");
  button.textContent = "Fetch new photo";
  section.appendChild(button);

  document.body.appendChild(section);

  // Fetch JSON and use it for both initial load and button
  const showError = () => {
    image.alt = "Failed to load image";
  };

  // HTTP framework applied
  const loadPhoto = () => {
    http.getRandom("/images.json", showError).then((src) => {
      if (src) image.src = src;
    });
  };

  button.addEventListener("click", loadPhoto);
  loadPhoto();
}

// --- Vanilla version for comparison ---

//  fetch("/images.json")
// .then(res => res.json())
// .then(list => {
//  const loadPhoto = () => {
//    const random = Math.floor(Math.random() * list.length);
//    image.src = list[random];
//  };

//  button.addEventListener("click", loadPhoto);
//  loadPhoto(); // initial load
// })
// .catch(err => {
//  image.alt = "Failed to load image list";
//  console.error("Error loading /images.json", err);
// });
// }