import { navigateTo, router } from "./ROUTER.JS";

// Handle link clicks
document.addEventListener("click", (e) => {
  if (e.target.matches("[data-link]")) {
    e.preventDefault();
    navigateTo(e.target.href);
  }
});

// Handle browser back/forward buttons
window.addEventListener("popstate", router);

// Initial load
router();