;(function () {
  const theme = localStorage.getItem("theme") || window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
  document.documentElement.setAttribute("data-theme", theme)
})()

function getInitialTheme() {
  const savedTheme = localStorage.getItem("theme")
  if (savedTheme) {
    return savedTheme
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

// Apply theme on load
const currentTheme = getInitialTheme()
const btnDarkMode = document.querySelector(".btn-dark-mode")

document.documentElement.setAttribute("data-theme", currentTheme)

// Toggle function for your UI button
function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme")
  const next = current === "dark" ? "light" : "dark"

  document.documentElement.setAttribute("data-theme", next)
  localStorage.setItem("theme", next)
}

btnDarkMode?.addEventListener("click", () => toggleTheme())
