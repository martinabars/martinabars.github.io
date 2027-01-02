const themeToggle = document.querySelector("[data-theme-toggle]");
const themeColor = document.querySelector("[data-theme-color]");
const root = document.documentElement;
const savedTheme = window.localStorage.getItem("manual-theme");

if (savedTheme === "light" || savedTheme === "dark") {
  root.dataset.theme = savedTheme;
}

function currentTheme() {
  return root.dataset.theme ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
}

function updateThemeToggle() {
  const dark = currentTheme() === "dark";
  themeToggle.textContent = dark ? "Light theme" : "Dark theme";
  themeToggle.setAttribute("aria-pressed", String(dark));
  themeColor.content = dark ? "#1B1915" : "#F3EEE3";
}

updateThemeToggle();

themeToggle.addEventListener("click", () => {
  const nextTheme = currentTheme() === "dark" ? "light" : "dark";
  root.dataset.theme = nextTheme;
  window.localStorage.setItem("manual-theme", nextTheme);
  updateThemeToggle();
});

window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
  if (!window.localStorage.getItem("manual-theme")) {
    updateThemeToggle();
  }
});
