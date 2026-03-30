/* Utilitários reutilizáveis para manipular URLs, valores aleatórios e dados exibidos nos cards */

// Retorna o ID do vídeo do YouTube a partir da URL
export function getYouTubeId(url) {
  if (!url) return "7RUA0IOfar8"; // fallback para URL inválida ou vazia
  if (url.includes("v=")) {
    return url.split("v=")[1].split("&")[0]; // extrai o parâmetro de consulta v
  }
  // Extrai o último segmento da URL para formatos alternativos de YouTube
  return url.split("/").pop();
}

// Gera uma porcentagem de 'match' aleatória para simular relevância
export function getRandomMatchScore() {
  return Math.floor(Math.random() * 20 + 80);
}

// Retorna uma duração fictícia para exibir nos detalhes do card
export function getRandomDuration(hasProgress) {
  return hasProgress
    ? "10 temporadas"
    : "2h " + Math.floor(Math.random() * 59) + "m";
}

// Escolhe aleatoriamente um selo de idade para o item
export function getRandomAgeBadge() {
  return Math.random() > 0.5
    ? { text: "A16", class: "red-accent" }
    : { text: "16", class: "" };
}
