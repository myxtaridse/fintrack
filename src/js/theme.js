export function initTheme() {
  const changeTheme = document.getElementById("change-theme");

  changeTheme.addEventListener("click", (e) => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");

    e.currentTarget.querySelector("p").textContent =
      isDark ? "Темная тема" : "Светлая тема";
  });
}