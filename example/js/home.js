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


// --- Vanilla version for comparison ---

// const section = document.createElement("section");
// section.classList.add("home-section");

// const textContainer = document.createElement("div");

// const heading = document.createElement("h1");
// heading.textContent = "Photographer Portfolio";
// textContainer.appendChild(heading);

// const name = document.createElement("p");
// name.id = "profile-name";
// name.textContent = "Name: Steven";
// textContainer.appendChild(name);

// const age = document.createElement("p");
// age.id = "profile-age";
// age.textContent = "Age: 72"
// textContainer.appendChild(age);

// const location = document.createElement("p");
// location.id = "profile-location";
// location.textContent = "Location: Moscow"
// textContainer.appendChild(location);

// const bio = document.createElement("p");
// bio.textContent = "I like butterflies...";
// bio.classList.add("photographer-bio");
// textContainer.appendChild(bio);

// const profileImage = document.createElement("img");
// profileImage.src = "img/photographer.jpg";
// profileImage.alt = "Photographer";
// profileImage.id = "photographer-image";

// section.appendChild(textContainer);
// section.appendChild(profileImage);
// document.body.appendChild(section);
// }
