import { createCard } from "./Card.js";

// Monta o carrossel de cards para cada categoria
export function createCarousel(category) {
  // Seção do slider que agrupa título, indicadores e linha de cards
  const section = document.createElement("div");
  section.className = "slider-section";

  // Header for Title and Indicators
  const header = document.createElement("div");
  header.className = "slider-header";

  const title = document.createElement("h2");
  title.className = "slider-title";
  title.innerText = category.title;

  const indicators = document.createElement("div");
  indicators.className = "slider-indicators";
  // Indicadores visuais do slider (atualmente estáticos)

  header.appendChild(title);
  header.appendChild(indicators);
  section.appendChild(header);

  const row = document.createElement("div");
  row.className = "movie-row";

  // Adiciona cada card de item à linha do carrossel
  category.items.forEach((item) => {
    const card = createCard(item);
    row.appendChild(card);
  });

  section.appendChild(row);
  return section;
}
