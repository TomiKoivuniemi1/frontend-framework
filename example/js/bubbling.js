// --- VANILLA VERSION --- (comment out the vanilla version to test the framework version below)
export function renderBubbling() {
    document.body.innerHTML = "";
  
    const parent = document.createElement("div");
    parent.className = "bubbling-parent";
    parent.textContent = "Parent";
  
    const child = document.createElement("div");
    child.className = "bubbling-child";
    child.textContent = "Child";
  
    const button = document.createElement("button");
    button.textContent = "Switch to green";
  
    // Event listeners with bubbling
    child.addEventListener("click", () => {
      child.classList.add("green-bg");
    });
  
    parent.addEventListener("click", () => {
      parent.classList.add("green-bg");
    });
  
    child.appendChild(button);
    parent.appendChild(child);
    document.body.appendChild(parent);
  }
  
// --- FRAMEWORK VERSION, copypaste from documentation or rm commenting out (/*...*/) to test:
/* import { Eventizer } from "../framework/index.js";

    export function renderBubbling() {
   document.body.innerHTML = "";

   const parent = document.createElement("div");
    parent.className = "bubbling-parent";
  parent.textContent = "Parent";

  const child = document.createElement("div");
  child.className = "bubbling-child";
  child.textContent = "Child";

   const button = document.createElement("button");
   button.textContent = "Switch to green";

  child.appendChild(button);
   parent.appendChild(child);
   document.body.appendChild(parent);

   // Use Eventizer to stop bubbling from button to parent
   Eventizer("click", ".bubbling-child button", () => {
    child.classList.add("green-bg");   }, { stop: true });

  Eventizer("click", ".bubbling-parent", () => {
    parent.classList.add("green-bg");
   });
}*/