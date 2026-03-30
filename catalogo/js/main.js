import { categories } from "./data.js";
import { createCarousel } from "./components/Carousel.js";

// Inicializa o app somente depois que o DOM estiver completamente carregado
document.addEventListener("DOMContentLoaded", () => {
  // Tenta carregar o perfil ativo do armazenamento local
  const nomePerfil = localStorage.getItem("perfilAtivoNome");
  const imagemPerfil = localStorage.getItem("perfilAtivoImagem");

  if (nomePerfil && imagemPerfil) {
    const kidsLink = document.querySelector(".kids-link");
    const profileIcon = document.querySelector(".profile-icon");

    if (kidsLink) kidsLink.textContent = nomePerfil;
    if (profileIcon) profileIcon.src = imagemPerfil;
  }

  const container = document.getElementById("main-content");

  if (container) {
    // Cria um carrossel de cards para cada categoria definida em data.js
    categories.forEach((category) => {
      const carousel = createCarousel(category);
      container.appendChild(carousel);
    });
  }
});
