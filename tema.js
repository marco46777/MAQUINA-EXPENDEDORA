const btn = document.getElementById("toggle-theme");
const body = document.body;
const iconSun = btn.querySelector(".bi-sun-fill");
const iconMoon = btn.querySelector(".bi-moon-fill");

// Detectar si ya hay tema guardado
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  activarDarkMode();
} else {
  activarLightMode();
}

btn.addEventListener("click", () => {
  if (body.classList.contains("dark-mode")) {
    activarLightMode();
  } else {
    activarDarkMode();
  }
});

function activarDarkMode() {
  body.classList.add("dark-mode");
  localStorage.setItem("theme", "dark");
  iconSun.classList.add("d-none");
  iconMoon.classList.remove("d-none");
}

function activarLightMode() {
  body.classList.remove("dark-mode");
  localStorage.setItem("theme", "light");
  iconSun.classList.remove("d-none");
  iconMoon.classList.add("d-none");
}
