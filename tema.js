// Seleciona o botão que alterna entre dark e light mode
const themeToggleButton = document.querySelector(".theme-toggle");

// Seleciona o elemento raiz HTML para aplicar o atributo de tema
const rootElement = document.documentElement;

// Recupera tema salvo no localStorage, se existir
const savedTheme = localStorage.getItem("theme");

// Detecta preferência de tema do sistema operacional
const prefersDarkScheme = window.matchMedia(
  "(prefers-color-scheme: dark)",
).matches;

// Define tema inicial: preferência salva ou preferência do sistema
const initialTheme = savedTheme || (prefersDarkScheme ? "dark" : "light");

/**
 * Aplica o tema selecionado ao documento
 * @param {string} theme - 'dark' ou 'light'
 */
function updateTheme(theme) {
  rootElement.dataset.theme = theme;
  themeToggleButton.textContent =
    theme === "dark" ? "☀️" : "🌙";
  themeToggleButton.setAttribute("aria-pressed", theme === "light");
  themeToggleButton.setAttribute(
    "aria-label",
    theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro",
  );
}

/**
 * Alterna entre dark mode e light mode
 */
function toggleTheme() {
  const nextTheme = rootElement.dataset.theme === "dark" ? "light" : "dark";
  updateTheme(nextTheme);
  localStorage.setItem("theme", nextTheme);
}

// Inicializa o tema e adiciona o listener de clique no botão
if (themeToggleButton) {
  updateTheme(initialTheme);
  themeToggleButton.addEventListener("click", toggleTheme);
}
