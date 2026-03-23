export function dompulator(tag) {
  //  Create a new HTML element with the given tag
  const element = document.createElement(tag);

  return {
    element,

    // Set attribute on the element
    setAttr(name, value) {
      element.setAttribute(name, value);
      return this; // allow chaining
    },

    // Set the text content of the element
    setText(text) {
      element.textContent = text;
      return this;
    },

    // Set the inner HTML of the element
    setHTML(html) {
      element.innerHTML = html;
      return this;
    },

    // Add CSS classes to the element
    addClass(...classNames) {
      element.classList.add(...classNames);
      return this;
    },

    // Attach an event listener with a callback
    on(event, callback) {
      element.addEventListener(event, callback);
      return this;
    },

    // Append child elements
    append(...children) {
      children.forEach(child => {
        if (child?.element) {
          element.appendChild(child.element);
        } else if (child instanceof HTMLElement) {
          element.appendChild(child);
        } else if (typeof child === "string") {
          element.appendChild(document.createTextNode(child));
        }
      });
      return this;
    },

     // Apply CSS styles
    setStyle(styles) {
      Object.assign(element.style, styles);
      return this;
    },

    // Get raw DOM element
    get() {
      return element;
    }
  };
}
