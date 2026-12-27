export interface Book {
  id: string;
  title: string;
  author: string;
  year: number;
  genre: string;
  condition: "novo" | "seminovo" | "usado - bom estado" | "usado - marcas de uso";
  stock: number;
  priceBRL: number; // Sol Nascente (used bookstore) price
  newPriceBRL: number; // typical price of a new copy at large Brazilian retailers
  pages: number;
  note: string;
}

// Sample catalog modeled on a real Brazilian used bookstore (sebo).
// Prices are illustrative for the demo; swap this file for a live catalog feed.
export const catalog: Book[] = [
  { id: "dom-casmurro", title: "Dom Casmurro", author: "Machado de Assis", year: 1899, genre: "clássico brasileiro", condition: "seminovo", stock: 3, priceBRL: 18, newPriceBRL: 44.9, pages: 256, note: "Edição comentada, sem grifos." },
  { id: "memorias-postumas", title: "Memórias Póstumas de Brás Cubas", author: "Machado de Assis", year: 1881, genre: "clássico brasileiro", condition: "usado - bom estado", stock: 2, priceBRL: 15, newPriceBRL: 39.9, pages: 368, note: "Capa com leve desgaste nas bordas." },
  { id: "grande-sertao", title: "Grande Sertão: Veredas", author: "João Guimarães Rosa", year: 1956, genre: "clássico brasileiro", condition: "seminovo", stock: 1, priceBRL: 42, newPriceBRL: 89.9, pages: 624, note: "Edição de bolso, miolo firme." },
  { id: "capitaes-areia", title: "Capitães da Areia", author: "Jorge Amado", year: 1937, genre: "clássico brasileiro", condition: "usado - bom estado", stock: 4, priceBRL: 16, newPriceBRL: 42.9, pages: 280, note: "" },
  { id: "hora-estrela", title: "A Hora da Estrela", author: "Clarice Lispector", year: 1977, genre: "clássico brasileiro", condition: "novo", stock: 5, priceBRL: 29, newPriceBRL: 44.9, pages: 88, note: "Lacrado." },
  { id: "vidas-secas", title: "Vidas Secas", author: "Graciliano Ramos", year: 1938, genre: "clássico brasileiro", condition: "usado - marcas de uso", stock: 2, priceBRL: 12, newPriceBRL: 36.9, pages: 176, note: "Grifos a lápis em poucas páginas." },
  { id: "sagarana", title: "Sagarana", author: "João Guimarães Rosa", year: 1946, genre: "contos", condition: "seminovo", stock: 1, priceBRL: 35, newPriceBRL: 74.9, pages: 416, note: "" },
  { id: "torto-arado", title: "Torto Arado", author: "Itamar Vieira Junior", year: 2019, genre: "ficção contemporânea", condition: "seminovo", stock: 2, priceBRL: 38, newPriceBRL: 69.9, pages: 264, note: "Como novo." },
  { id: "sapiens", title: "Sapiens: Uma Breve História da Humanidade", author: "Yuval Noah Harari", year: 2011, genre: "não ficção", condition: "usado - bom estado", stock: 3, priceBRL: 34, newPriceBRL: 79.9, pages: 464, note: "" },
  { id: "habitos-atomicos", title: "Hábitos Atômicos", author: "James Clear", year: 2018, genre: "autoajuda", condition: "seminovo", stock: 2, priceBRL: 36, newPriceBRL: 74.9, pages: 320, note: "" },
  { id: "psicologia-financeira", title: "A Psicologia Financeira", author: "Morgan Housel", year: 2020, genre: "finanças", condition: "novo", stock: 4, priceBRL: 44, newPriceBRL: 64.9, pages: 288, note: "Lacrado." },
  { id: "pai-rico", title: "Pai Rico, Pai Pobre", author: "Robert T. Kiyosaki", year: 1997, genre: "finanças", condition: "usado - bom estado", stock: 6, priceBRL: 22, newPriceBRL: 59.9, pages: 336, note: "" },
  { id: "1984", title: "1984", author: "George Orwell", year: 1949, genre: "distopia", condition: "seminovo", stock: 5, priceBRL: 24, newPriceBRL: 49.9, pages: 416, note: "Tradução de Alexandre Hubner." },
  { id: "admiravel-mundo-novo", title: "Admirável Mundo Novo", author: "Aldous Huxley", year: 1932, genre: "distopia", condition: "usado - bom estado", stock: 2, priceBRL: 20, newPriceBRL: 46.9, pages: 312, note: "" },
  { id: "hobbit", title: "O Hobbit", author: "J.R.R. Tolkien", year: 1937, genre: "fantasia", condition: "seminovo", stock: 2, priceBRL: 32, newPriceBRL: 69.9, pages: 336, note: "Ilustrado." },
  { id: "senhor-aneis", title: "O Senhor dos Anéis: A Sociedade do Anel", author: "J.R.R. Tolkien", year: 1954, genre: "fantasia", condition: "usado - bom estado", stock: 1, priceBRL: 45, newPriceBRL: 99.9, pages: 576, note: "Volume único da trilogia vendido avulso." },
  { id: "harry-potter-1", title: "Harry Potter e a Pedra Filosofal", author: "J.K. Rowling", year: 1997, genre: "fantasia", condition: "usado - marcas de uso", stock: 3, priceBRL: 26, newPriceBRL: 64.9, pages: 264, note: "Capa clássica da Rocco." },
  { id: "codigo-limpo", title: "Código Limpo", author: "Robert C. Martin", year: 2008, genre: "tecnologia", condition: "seminovo", stock: 1, priceBRL: 68, newPriceBRL: 149.9, pages: 425, note: "Sem grifos, raro em sebo." },
  { id: "pragmatic-programmer", title: "O Programador Pragmático", author: "Andrew Hunt e David Thomas", year: 1999, genre: "tecnologia", condition: "usado - bom estado", stock: 1, priceBRL: 74, newPriceBRL: 159.9, pages: 344, note: "" },
  { id: "designing-data", title: "Designing Data-Intensive Applications", author: "Martin Kleppmann", year: 2017, genre: "tecnologia", condition: "seminovo", stock: 1, priceBRL: 145, newPriceBRL: 329.9, pages: 616, note: "Em inglês, importado." },
  { id: "pequeno-principe", title: "O Pequeno Príncipe", author: "Antoine de Saint-Exupéry", year: 1943, genre: "infantojuvenil", condition: "novo", stock: 8, priceBRL: 19, newPriceBRL: 34.9, pages: 96, note: "Edição ilustrada, lacrado." },
  { id: "alquimista", title: "O Alquimista", author: "Paulo Coelho", year: 1988, genre: "ficção", condition: "usado - bom estado", stock: 4, priceBRL: 17, newPriceBRL: 44.9, pages: 208, note: "" },
  { id: "ensaio-cegueira", title: "Ensaio sobre a Cegueira", author: "José Saramago", year: 1995, genre: "ficção", condition: "seminovo", stock: 2, priceBRL: 33, newPriceBRL: 69.9, pages: 312, note: "" },
  { id: "cem-anos-solidao", title: "Cem Anos de Solidão", author: "Gabriel García Márquez", year: 1967, genre: "realismo mágico", condition: "usado - bom estado", stock: 2, priceBRL: 36, newPriceBRL: 79.9, pages: 448, note: "" },
];

export function normalize(s: string): string {
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export function searchCatalog(query: string, limit = 5): Book[] {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  return catalog
    .map((b) => {
      const hay = normalize(`${b.title} ${b.author} ${b.genre}`);
      const score = terms.reduce((acc, t) => acc + (hay.includes(t) ? 1 : 0), 0);
      return { b, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.b.priceBRL - b.b.priceBRL)
    .slice(0, limit)
    .map((x) => x.b);
}

export function comparePrice(book: Book) {
  const savings = book.newPriceBRL - book.priceBRL;
  const pct = Math.round((savings / book.newPriceBRL) * 100);
  return {
    title: book.title,
    author: book.author,
    condition: book.condition,
    stock: book.stock,
    ourPriceBRL: book.priceBRL,
    typicalNewPriceBRL: book.newPriceBRL,
    youSaveBRL: Number(savings.toFixed(2)),
    youSavePercent: pct,
    verdict:
      pct >= 50
        ? "Less than half the price of a new copy — hard to beat anywhere."
        : pct >= 35
          ? "Well below the new-copy price; worth it if the condition works for you."
          : "Cheaper than new, but the gap is smaller — compare condition and shipping.",
    note: book.note || undefined,
  };
}

export function recommend(opts: { budgetBRL?: number; genre?: string; mood?: string; limit?: number }) {
  const moodGenre: Record<string, string[]> = {
    leve: ["infantojuvenil", "ficção", "contos"],
    pesado: ["distopia", "clássico brasileiro"],
    aprender: ["não ficção", "finanças", "tecnologia", "autoajuda"],
    fugir: ["fantasia", "realismo mágico", "ficção"],
  };
  const genres = opts.genre ? [normalize(opts.genre)] : (moodGenre[normalize(opts.mood ?? "")] ?? []);
  return catalog
    .filter((b) => b.stock > 0)
    .filter((b) => !opts.budgetBRL || b.priceBRL <= opts.budgetBRL)
    .filter((b) => !genres.length || genres.some((g) => normalize(b.genre).includes(g)))
    .map(comparePrice)
    .sort((a, b) => b.youSavePercent - a.youSavePercent)
    .slice(0, opts.limit ?? 3);
}

export function similarBooks(title: string, limit = 3) {
  const [base] = searchCatalog(title, 1);
  if (!base) return [];
  return catalog
    .filter((b) => b.id !== base.id && b.stock > 0)
    .map((b) => ({
      b,
      score:
        (b.author === base.author ? 3 : 0) +
        (b.genre === base.genre ? 2 : 0) +
        (Math.abs(b.priceBRL - base.priceBRL) <= 10 ? 1 : 0),
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => comparePrice(x.b));
}

export function giftFinder(opts: { budgetBRL?: number; forWhom?: string }) {
  const who = normalize(opts.forWhom ?? "");
  const genre = /crianca|filho|sobrinho|adolescente/.test(who)
    ? "infantojuvenil"
    : /programador|dev|tecnologia|engenheiro/.test(who)
      ? "tecnologia"
      : /dinheiro|financ|invest/.test(who)
        ? "finanças"
        : undefined;
  return recommend({ budgetBRL: opts.budgetBRL, genre, limit: 3 }).map((r) => ({
    ...r,
    giftNote: "Used bookstore copy — check condition note before gifting; we can wrap it at pickup.",
  }));
}

export function tradeInEstimate(title: string) {
  const [hit] = searchCatalog(title, 1);
  // A sebo typically pays 30–40% of its resale price for a copy in good condition.
  const base = hit ? hit.priceBRL : 25;
  return {
    title: hit?.title ?? title,
    inCatalog: Boolean(hit),
    estimatedOfferBRL: [Math.round(base * 0.3), Math.round(base * 0.4)],
    howItWorks:
      "Bring the book to the store or send photos on WhatsApp. Final offer depends on condition and current stock; payment in cash or 20% extra as store credit.",
  };
}

export const storeInfo = {
  name: "Livraria Sebo Sol Nascente",
  city: "Londrina, PR, Brasil",
  hours: "Mon–Fri 9h–18h, Sat 9h–13h",
  pickup: "Reserve in chat, pick up in store with the reservation code.",
  shipping: "Ships anywhere in Brazil via Correios; freight calculated on WhatsApp by CEP.",
  payment: "Pix, card, or cash at pickup. Reserve first, pay on confirmation.",
  tradeIn: "We buy used books — ask for an estimate with trade_in_estimate.",
};
