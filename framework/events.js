export const Eventizer = (type, selector, cb, { prevent = false, stop = false } = {}) =>
  document.addEventListener(type, (e) => {
    if (e.target.matches(selector)) {
      if (prevent) e.preventDefault();
      if (stop) e.stopPropagation();
      cb(e);
    }
  });
