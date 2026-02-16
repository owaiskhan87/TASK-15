import { Home, About, Contact } from "./VIEWS.JS";

const routes = {
  "/": Home,
  "/about": About,
  "/contact": Contact
};

const app = document.getElementById("app");
const loader = document.getElementById("loader");

export function navigateTo(url) {
  history.pushState(null, null, url);
  router();
}

export function router() {
  const path = window.location.pathname;
  const view = routes[path] || Home;

  showLoader();

  setTimeout(() => {
    app.innerHTML = view();
    hideLoader();
  }, 300); // simulate loading delay
}

function showLoader() {
  loader.classList.remove("hidden");
}

function hideLoader() {
  loader.classList.add("hidden");
}