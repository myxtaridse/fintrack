const nav = document.getElementById("nav-menu")
const toggleHidden = document.getElementById("toggleHidden")
const changeTheme = document.getElementById("change-theme")
const logo = document.getElementById("logo")

changeTheme.addEventListener("click", (e) => {
  document.body.classList.toggle("dark")
  const isDark = document.body.classList.contains("dark")

  e.currentTarget.querySelector("p").textContent = isDark ? "Темная тема" : "Светлая тема"
})

const navLinks = nav.querySelectorAll('a.nav-link')
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach(item => item.classList.remove('active'))

    link.classList.add('active')
  })
})

toggleHidden.addEventListener("click", (e) => {
  nav.classList.add("collapsed");
})

logo.addEventListener("click", () => {
  nav.classList.remove("collapsed");
})