document.addEventListener("DOMContentLoaded", () => {
  const profileLinks = document.querySelectorAll(".profiles a.profile");

  profileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const img = link.querySelector("img");
      const caption = link.querySelector("figcaption");

      if (img && caption) {
        const perfilAtivoNome = caption.textContent.trim();
        const perfilAtivoImagem = img.src;

        localStorage.setItem("perfilAtivoNome", perfilAtivoNome);
        localStorage.setItem("perfilAtivoImagem", perfilAtivoImagem);
      }
    });
  });
});
