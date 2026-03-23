import { dlbutton } from "../components/dlbutton.js";

export function renderGallery() {
    document.body.innerHTML = "";
  
    import("./navbar.js").then(({ renderNavbar }) => renderNavbar());
  
    const section = document.createElement("section");
    section.classList.add("gallery-section");
  
    const heading = document.createElement("h1");
    heading.textContent = "Gallery";
    section.appendChild(heading);
  
    const grid = document.createElement("div");
    grid.classList.add("gallery-grid");
  
    const imageSources = [
      "img/gallery1.jpeg",
      "img/gallery2.jpeg",
      "img/gallery3.jpeg",
      "img/gallery4.jpeg",
      "img/gallery5.jpeg",
      "img/gallery6.jpeg"
    ];
  
    imageSources.forEach((src, index) => {
      const imgWrapper = document.createElement("div");
      imgWrapper.classList.add("image-wrapper");
  
      const img = document.createElement("img");
      img.src = src;
      img.alt = `Gallery Image ${index + 1}`;
      img.classList.add("gallery-image");
  
      // Component framework is applied here
      const downloadBtn = new dlbutton({
        href: src,
        download: `gallery${index + 1}.jpg`,
      }).render();
      
      imgWrapper.appendChild(downloadBtn);      
  
      imgWrapper.appendChild(img);
      imgWrapper.appendChild(downloadBtn);
      grid.appendChild(imgWrapper);
    });
  
    section.appendChild(grid);
    document.body.appendChild(section);
  }

// --- Vanilla version for comparison ---
//  const downloadBtn = document.createElement("a");
//  downloadBtn.href = src;
//  downloadBtn.download = `gallery${index + 1}.jpg`;
//  downloadBtn.textContent = "Download";
//  downloadBtn.classList.add("download-button");