export function initNavigation() {
  const nav = document.getElementById("nav-menu");
  const toggleHidden = document.getElementById("toggleHidden");
  const logo = document.getElementById("logo");

  toggleHidden.addEventListener("click", () => {
    nav.classList.add("collapsed");
  });

  logo.addEventListener("click", () => {
    nav.classList.remove("collapsed");
  });
}