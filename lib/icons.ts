export interface IconDefinition {
  id: string
  name: string
  category: string
  path: string
  viewBox?: string
}

export const ICON_CATEGORIES = [
  { id: "all", label: "Todos" },
  { id: "places", label: "Lugares" },
  { id: "people", label: "Pessoas" },
  { id: "animals", label: "Animais" },
  { id: "objects", label: "Objetos" },
  { id: "sports", label: "Esportes" },
  { id: "nature", label: "Natureza" },
  { id: "symbols", label: "Símbolos" },
]

export const ICONS: IconDefinition[] = [
  // Places
  { id: "eiffel", name: "Torre Eiffel", category: "places", path: "M12 2L8 22h8L12 2zm-2 8h4m-5 4h6m-7 4h8" },
  { id: "pyramid", name: "Pirâmide", category: "places", path: "M12 3L2 21h20L12 3z" },
  { id: "castle", name: "Castelo", category: "places", path: "M4 21V11l2-2V6l2-2v3l2-2v3l2-2v3l2 2v3l2-2V6l2 2v3l2 2v10H4zm2-8h2v4H6v-4zm10 0h2v4h-2v-4zm-5 0h2v8h-2v-8z" },
  { id: "lighthouse", name: "Farol", category: "places", path: "M12 2v4m0 0l-3 2v12h6V8l-3-2zm-2 10h4m-4 4h4M8 22h8" },
  { id: "bridge", name: "Ponte", category: "places", path: "M2 16c2-4 4-6 6-6s4 2 6 6m-12 0c2-4 4-6 6-6s4 2 6 6M2 16h20v4H2v-4z" },
  { id: "house", name: "Casa", category: "places", path: "M3 12l9-9 9 9M5 10v10h14V10" },
  { id: "church", name: "Igreja", category: "places", path: "M12 2v4m-2 0h4M8 22V10l4-4 4 4v12H8zm4-8v8" },
  { id: "monument", name: "Monumento", category: "places", path: "M12 2l2 6h-4l2-6zm-3 8h6l1 12H8l1-12z" },
  
  // People
  { id: "person", name: "Pessoa", category: "people", path: "M12 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM8 14c0-2 2-4 4-4s4 2 4 4v6H8v-6z" },
  { id: "astronaut", name: "Astronauta", category: "people", path: "M12 2a5 5 0 0 0-5 5v2a5 5 0 0 0 10 0V7a5 5 0 0 0-5-5zm-3 12v8h6v-8m-6 2h6" },
  { id: "chef", name: "Chef", category: "people", path: "M12 2c-2 0-4 2-4 4v2c0 2 2 4 4 4s4-2 4-4V6c0-2-2-4-4-4zm-2 12v8h4v-8m-6 1h8" },
  { id: "knight", name: "Cavaleiro", category: "people", path: "M12 2c-2 0-3 1-3 3v3l-2 2v4l2 2v6h6v-6l2-2v-4l-2-2V5c0-2-1-3-3-3z" },
  { id: "pirate", name: "Pirata", category: "people", path: "M12 2a4 4 0 0 0-4 4v2a4 4 0 0 0 8 0V6a4 4 0 0 0-4-4zm-6 6h12M8 14l4 8 4-8H8z" },
  { id: "scientist", name: "Cientista", category: "people", path: "M9 2v6l-2 2v8h10v-8l-2-2V2m-3 4h2" },
  { id: "dancer", name: "Dançarino", category: "people", path: "M12 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-2 6l-4 4 2 2 4-4 4 4 2-2-4-4-2 6v6h-4v-6l2-6z" },
  { id: "king", name: "Rei", category: "people", path: "M12 2l2 4-2 2 2 2-2 4h-4l-2-4 2-2-2-2 2-4h4zm-3 14v6h6v-6H9z" },
  
  // Animals
  { id: "lion", name: "Leão", category: "animals", path: "M12 6a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm-6 4a6 6 0 1 1 12 0 6 6 0 0 1-12 0zm6-2a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm4 1a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm-8 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm4 10v-4" },
  { id: "elephant", name: "Elefante", category: "animals", path: "M6 8c0-2 2-4 4-4h4c2 0 4 2 4 4v8c0 2-2 4-4 4h-4c-2 0-4-2-4-4V8zm-2 4v4c0 1 1 2 2 2v2m12-8v4c0 1-1 2-2 2v2" },
  { id: "eagle", name: "Águia", category: "animals", path: "M12 2L4 10l4-1-2 5 4-2 2 10 2-10 4 2-2-5 4 1L12 2z" },
  { id: "shark", name: "Tubarão", category: "animals", path: "M2 12l4-4v8l-4-4zm4 0h14l2-2-6-4-4 4-6 2z" },
  { id: "butterfly", name: "Borboleta", category: "animals", path: "M12 4v16M8 8c-4 0-6 4-6 6s2 4 6 4c2 0 4-2 4-4s-2-4-4-6zm8 0c4 0 6 4 6 6s-2 4-6 4c-2 0-4-2-4-4s2-4 4-6z" },
  { id: "dolphin", name: "Golfinho", category: "animals", path: "M2 12c4-4 8-4 12 0s8 4 12 0M8 8c2-2 4-2 6 0 2-2 4-2 6 0" },
  { id: "wolf", name: "Lobo", category: "animals", path: "M12 4l-4 4-4-2v8l4 4h8l4-4V6l-4 2-4-4zm-2 6a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm4 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" },
  { id: "penguin", name: "Pinguim", category: "animals", path: "M12 2c-3 0-5 2-5 5v8c0 3 2 5 5 5s5-2 5-5V7c0-3-2-5-5-5zm-2 8a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm4 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" },
  
  // Objects
  { id: "crown", name: "Coroa", category: "objects", path: "M4 16l2-8 4 4 2-8 2 8 4-4 2 8H4zm0 2h16v2H4v-2z" },
  { id: "trophy", name: "Troféu", category: "objects", path: "M6 4h12v4c0 3-2 6-6 6s-6-3-6-6V4zm-2 0v4c0 2 1 3 2 4v2h2v6h8v-6h2v-2c1-1 2-2 2-4V4h-2m-8 16h4" },
  { id: "key", name: "Chave", category: "objects", path: "M15 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zm-4 4v11m-2-4h4m-4-4h4" },
  { id: "compass", name: "Bússola", category: "objects", path: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 4l2 6-6 2 2-6 2-2z" },
  { id: "hourglass", name: "Ampulheta", category: "objects", path: "M6 2h12v4l-4 6 4 6v4H6v-4l4-6-4-6V2z" },
  { id: "telescope", name: "Telescópio", category: "objects", path: "M2 8l6 4 8-8 6 2-8 8-4 6-8-12z" },
  { id: "microscope", name: "Microscópio", category: "objects", path: "M12 2v6m-2-4h4m-2 4c-2 0-4 2-4 4v8h8v-8c0-2-2-4-4-4zm-4 14h8" },
  { id: "book", name: "Livro", category: "objects", path: "M4 4h6c1 0 2 1 2 2v14c0-1-1-2-2-2H4V4zm16 0h-6c-1 0-2 1-2 2v14c0-1 1-2 2-2h6V4z" },
  { id: "treasure", name: "Tesouro", category: "objects", path: "M4 10c0-2 2-4 4-4h8c2 0 4 2 4 4v8c0 2-2 4-4 4H8c-2 0-4-2-4-4v-8zm6-4V4c0-1 1-2 2-2s2 1 2 2v2" },
  { id: "dice", name: "Dado", category: "objects", path: "M4 4h16v16H4V4zm4 4h2v2H8V8zm6 0h2v2h-2V8zm-3 3h2v2h-2v-2zm-3 3h2v2H8v-2zm6 0h2v2h-2v-2z" },
  
  // Sports
  { id: "soccer", name: "Futebol", category: "sports", path: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 4l3 2-1 3h-4l-1-3 3-2zm-4 6l-2 2 2 4h8l2-4-2-2h-8z" },
  { id: "basketball", name: "Basquete", category: "sports", path: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 0v20M2 12h20M4.5 5.5C7 8 9 10 12 12s5 4 7.5 6.5M4.5 18.5C7 16 9 14 12 12s5-4 7.5-6.5" },
  { id: "tennis", name: "Tênis", category: "sports", path: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM7 7c3 3 7 3 10 0M7 17c3-3 7-3 10 0" },
  { id: "racing", name: "Corrida", category: "sports", path: "M4 16l4-8h8l4 8H4zm4-8V4h8v4m-8 10v2m8-2v2" },
  { id: "bicycle", name: "Bicicleta", category: "sports", path: "M5 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm14 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM5 15l4-4h4l2-4h4m-8 4l2 4" },
  { id: "medal", name: "Medalha", category: "sports", path: "M12 8a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm-2-6l-2 6m8-6l2 6m-6-6v6" },
  { id: "target", name: "Alvo", category: "sports", path: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm0 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" },
  { id: "bowling", name: "Boliche", category: "sports", path: "M12 2c2 0 3 2 3 4v10c0 3-1 6-3 6s-3-3-3-6V6c0-2 1-4 3-4z" },
  
  // Nature
  { id: "mountain", name: "Montanha", category: "nature", path: "M12 4L2 20h20L12 4zm-4 10l4-6 4 6" },
  { id: "volcano", name: "Vulcão", category: "nature", path: "M12 2c-1 0-2 2-2 4 0 1 1 2 2 2s2-1 2-2c0-2-1-4-2-4zM4 22l4-12h8l4 12H4z" },
  { id: "palm", name: "Palmeira", category: "nature", path: "M12 22V10m0 0c-4-2-6-6-6-8 2 1 4 2 6 4m0 4c4-2 6-6 6-8-2 1-4 2-6 4m-4 4c-2-4-2-8 0-10 1 2 2 4 4 6m4 4c2-4 2-8 0-10-1 2-2 4-4 6" },
  { id: "snowflake", name: "Floco de Neve", category: "nature", path: "M12 2v20M4 8l16 8M4 16l16-8m-8-4l-4 4 4 4m0 4l-4-4 4-4m0-4l4 4-4 4m0 4l4-4-4-4" },
  { id: "sun", name: "Sol", category: "nature", path: "M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm0-4v2m0 16v2m8-10h2M2 12h2m14.5-6.5l1.5 1.5M4 4l1.5 1.5m13 13l1.5 1.5M4 20l1.5-1.5" },
  { id: "moon", name: "Lua", category: "nature", path: "M12 2a10 10 0 0 0 0 20c-6 0-8-4-8-10s2-10 8-10z" },
  { id: "flower", name: "Flor", category: "nature", path: "M12 2c-2 0-3 2-3 4 0 1 1 3 3 3s3-2 3-3c0-2-1-4-3-4zM8 6c-2 0-3 1-3 3s1 3 3 3c1 0 2-1 3-2-1-1-2-3-3-4zm8 0c2 0 3 1 3 3s-1 3-3 3c-1 0-2-1-3-2 1-1 2-3 3-4zm-4 6v10M9 18h6" },
  { id: "tree", name: "Árvore", category: "nature", path: "M12 2l-6 8h3l-4 6h4l-3 6h12l-3-6h4l-4-6h3L12 2z" },
  { id: "wave", name: "Onda", category: "nature", path: "M2 12c2-2 4-4 6-4s4 2 6 4 4 4 6 4M2 16c2-2 4-4 6-4s4 2 6 4 4 4 6 4" },
  
  // Symbols
  { id: "star", name: "Estrela", category: "symbols", path: "M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7l3-7z" },
  { id: "heart", name: "Coração", category: "symbols", path: "M12 21C8 17 2 13 2 8a5 5 0 0 1 10 0 5 5 0 0 1 10 0c0 5-6 9-10 13z" },
  { id: "arrow-up", name: "Seta", category: "symbols", path: "M12 4v16m-6-6l6-6 6 6" },
  { id: "lightning", name: "Raio", category: "symbols", path: "M13 2L4 14h7l-1 8 9-12h-7l1-8z" },
  { id: "music", name: "Música", category: "symbols", path: "M9 18V6l12-3v12m-12 3a3 3 0 1 1-6 0 3 3 0 0 1 6 0zm12-3a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" },
  { id: "peace", name: "Paz", category: "symbols", path: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 0v20m0-10L6 18m6-6l6 6" },
  { id: "infinity", name: "Infinito", category: "symbols", path: "M6 12c0-2 1.5-4 4-4s4 2 4 4-1.5 4-4 4-4-2-4-4zm8 0c0-2 1.5-4 4-4s4 2 4 4-1.5 4-4 4-4-2-4-4z" },
  { id: "question", name: "Pergunta", category: "symbols", path: "M12 2a6 6 0 0 0-6 6c0 2 1 3 3 4l1 2v2h4v-2l1-2c2-1 3-2 3-4a6 6 0 0 0-6-6zm0 16v2" },
  { id: "exclamation", name: "Exclamação", category: "symbols", path: "M12 2v12m0 4v2" },
  { id: "check", name: "Confirmado", category: "symbols", path: "M4 12l5 5 11-11" },
  { id: "x", name: "X", category: "symbols", path: "M6 6l12 12M6 18L18 6" },
  { id: "plus", name: "Mais", category: "symbols", path: "M12 4v16m-8-8h16" },
  { id: "diamond", name: "Diamante", category: "symbols", path: "M12 2l6 6-6 14-6-14 6-6z" },
  { id: "flag", name: "Bandeira", category: "symbols", path: "M4 2v20m0-18c4-2 8 0 12-2v10c-4 2-8 0-12 2" },
  { id: "bell", name: "Sino", category: "symbols", path: "M12 2a2 2 0 0 0-2 2v1c-3 1-5 4-5 7v4l-2 2v1h18v-1l-2-2v-4c0-3-2-6-5-7V4a2 2 0 0 0-2-2zm-2 18a2 2 0 1 0 4 0" },
  { id: "clock", name: "Relógio", category: "symbols", path: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 4v6l4 2" },
]

export function getIconsByCategory(category: string): IconDefinition[] {
  if (category === "all") return ICONS
  return ICONS.filter(icon => icon.category === category)
}

export function searchIcons(query: string): IconDefinition[] {
  const normalizedQuery = query.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  return ICONS.filter(icon => 
    icon.name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(normalizedQuery) ||
    icon.id.toLowerCase().includes(normalizedQuery)
  )
}
