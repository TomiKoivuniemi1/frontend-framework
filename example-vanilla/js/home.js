export function renderHome() {
    document.body.innerHTML = "";
  
    import("./navbar.js").then(({ renderNavbar }) => renderNavbar());
  
    const section = document.createElement("section");
    section.classList.add("home-section");
  
    const textContainer = document.createElement("div");
  
    const heading = document.createElement("h1");
    heading.textContent = "Photographer Portfolio";
    textContainer.appendChild(heading);
  
    const name = document.createElement("p");
    name.id = "profile-name";
    name.textContent = "Name: Steven";
    textContainer.appendChild(name);
  
    const age = document.createElement("p");
    age.id = "profile-age";
    age.textContent = "Age: 72"
    textContainer.appendChild(age);
  
    const location = document.createElement("p");
    location.id = "profile-location";
    location.textContent = "Location: Moscow"
    textContainer.appendChild(location);
  
    const bio = document.createElement("p");
    bio.textContent = "I like butterflies...";
    bio.classList.add("photographer-bio");
    textContainer.appendChild(bio);
  
    const profileImage = document.createElement("img");
    profileImage.src = "img/photographer.jpg";
    profileImage.alt = "Photographer";
    profileImage.id = "photographer-image";
  
    section.appendChild(textContainer);
    section.appendChild(profileImage);
    document.body.appendChild(section);
  }
  