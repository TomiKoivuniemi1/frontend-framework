import { renderHome } from "./home.js";
import { renderGallery } from "./gallery.js";
import { renderContact } from "./contact.js";
import { renderFetch } from "./fetch.js";
import { renderBubbling } from "./bubbling.js";

export const routes = {
  home: renderHome,
  gallery: renderGallery,
  contact: renderContact,
  fetch: renderFetch,
  bubbling: renderBubbling,
};