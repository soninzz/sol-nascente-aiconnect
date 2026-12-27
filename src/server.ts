import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { catalog, comparePrice, giftFinder, recommend, searchCatalog, similarBooks, storeInfo, tradeInEstimate } from "./catalog.ts";

// Minimal MCP server over HTTP (JSON-RPC 2.0) + static demo page.
// AI Connect calls /api/mcp from the visitor's browser; the visitor's own
// model decides when to call these tools. The bookstore pays no tokens.

const tools = [
  {
    name: "search_books",
    description:
      "Search the Sol Nascente used-bookstore catalog by title, author or genre. Returns price (BRL), condition and stock for each match.",
    inputSchema: {
      type: "object",
      properties: { query: { type: "string", description: "Title, author or genre, e.g. 'Machado de Assis' or 'distopia'" } },
      required: ["query"],
    },
  },
  {
    name: "compare_price",
    description:
      "Compare our used-book price for a title against the typical price of a new copy at large Brazilian retailers. Use this when the visitor asks if it is cheaper here, or whether buying here is worth it. Returns both prices, savings in BRL and percent, condition, stock and a verdict.",
    inputSchema: {
      type: "object",
      properties: { title: { type: "string", description: "Book title to compare" } },
      required: ["title"],
    },
  },
  {
    name: "best_deals",
    description:
      "List the books with the biggest discount versus a new copy right now, optionally within a genre. Use for 'what is worth buying here?' style questions.",
    inputSchema: {
      type: "object",
      properties: { genre: { type: "string", description: "Optional genre filter, e.g. 'tecnologia'" } },
    },
  },
  {
    name: "reserve_book",
    description:
      "Reserve a copy for the visitor (add to cart). Use when they ask to buy, reserve, or add a book to the cart. Returns a reservation code, the price, remaining stock after the reservation, and a WhatsApp link to confirm pickup/payment with the store. Fails honestly if out of stock.",
    inputSchema: {
      type: "object",
      properties: {
        title: { type: "string", description: "Book title to reserve" },
        name: { type: "string", description: "Visitor's name, if they gave it" },
      },
      required: ["title"],
    },
  },
  {
    name: "purchase_link",
    description:
      "Get the direct purchase/WhatsApp link for a book, prefilled with title and price. Use when the visitor asks for the product link or how to buy.",
    inputSchema: {
      type: "object",
      properties: { title: { type: "string" } },
      required: ["title"],
    },
  },
  {
    name: "recommend_books",
    description: "Recommend books by budget (BRL), genre, or mood ('leve', 'pesado', 'aprender', 'fugir'). Use for 'what do you recommend under R$30?' style questions. Returns best discounts first.",
    inputSchema: { type: "object", properties: { budgetBRL: { type: "number" }, genre: { type: "string" }, mood: { type: "string" } } },
  },
  {
    name: "gift_finder",
    description: "Find a gift book by budget and who it is for (child, developer, finance fan...). Returns options with condition notes so the visitor does not gift a worn copy by accident.",
    inputSchema: { type: "object", properties: { budgetBRL: { type: "number" }, forWhom: { type: "string" } } },
  },
  {
    name: "similar_books",
    description: "Books similar to a title (same author/genre/price range) that are in stock. Use for 'I liked X, what else?' or when the wanted title is out of stock.",
    inputSchema: { type: "object", properties: { title: { type: "string" } }, required: ["title"] },
  },
  {
    name: "trade_in_estimate",
    description: "Estimate what the store would pay to BUY a used book from the visitor (sebos buy books too). Use when they ask about selling their books.",
    inputSchema: { type: "object", properties: { title: { type: "string" } }, required: ["title"] },
  },
  {
    name: "store_info",
    description: "Store hours, pickup, shipping, payment and trade-in policy. Use for logistics questions instead of guessing.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "join_waitlist",
    description: "Add the visitor to the waitlist for a title that is out of stock or not in the catalog, so the store can notify them when a copy arrives.",
    inputSchema: { type: "object", properties: { title: { type: "string" }, contact: { type: "string", description: "WhatsApp or email, if given" } }, required: ["title"] },
  },
  {
    name: "book_details",
    description: "Full details of one catalog book: edition year, pages, condition notes, stock and prices.",
    inputSchema: {
      type: "object",
      properties: { title: { type: "string" } },
      required: ["title"],
    },
  },
];

function callTool(name: string, args: Record<string, unknown>) {
  if (name === "search_books") {
    const hits = searchCatalog(String(args.query ?? ""));
    return hits.length
      ? hits.map((b) => ({ title: b.title, author: b.author, priceBRL: b.priceBRL, condition: b.condition, stock: b.stock, genre: b.genre }))
      : { found: false, hint: "No match in the catalog. Suggest a similar title or genre." };
  }
  if (name === "compare_price") {
    const [hit] = searchCatalog(String(args.title ?? ""), 1);
    return hit ? comparePrice(hit) : { found: false, hint: "Title not in the catalog, so no price comparison is possible." };
  }
  if (name === "best_deals") {
    const genre = String(args.genre ?? "").toLowerCase();
    return catalog
      .filter((b) => b.stock > 0 && (!genre || b.genre.toLowerCase().includes(genre)))
      .map(comparePrice)
      .sort((a, b) => b.youSavePercent - a.youSavePercent)
      .slice(0, 5);
  }
  if (name === "reserve_book" || name === "purchase_link") {
    const [hit] = searchCatalog(String(args.title ?? ""), 1);
    if (!hit) return { found: false, hint: "Title not in the catalog." };
    const msg = encodeURIComponent(
      `Olá! Quero o livro "${hit.title}" (${hit.author}) por R$ ${hit.priceBRL.toFixed(2).replace(".", ",")} que vi no site. Ainda está disponível?`,
    );
    const whatsapp = `https://wa.me/5543998430090?text=${msg}`;
    if (name === "purchase_link")
      return { title: hit.title, priceBRL: hit.priceBRL, condition: hit.condition, stock: hit.stock, buyViaWhatsApp: whatsapp };
    if (hit.stock <= 0)
      return { reserved: false, reason: "Out of stock.", title: hit.title, hint: "Offer to notify when another copy arrives." };
    hit.stock -= 1;
    const code = `SN-${hit.id.slice(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
    return {
      reserved: true,
      reservationCode: code,
      title: hit.title,
      author: hit.author,
      priceBRL: hit.priceBRL,
      condition: hit.condition,
      stockLeft: hit.stock,
      heldFor: String(args.name ?? "visitor"),
      nextStep: "Tell the visitor the copy is held under the reservation code and to confirm pickup/payment with the store on WhatsApp (number on the store page). Do not paste external links.",
    };
  }
  if (name === "recommend_books") return recommend(args as any);
  if (name === "gift_finder") return giftFinder(args as any);
  if (name === "similar_books") {
    const sims = similarBooks(String(args.title ?? ""));
    return sims.length ? sims : { found: false, hint: "No similar in-stock titles." };
  }
  if (name === "trade_in_estimate") return tradeInEstimate(String(args.title ?? ""));
  if (name === "store_info") return storeInfo;
  if (name === "join_waitlist")
    return { waitlisted: true, title: String(args.title ?? ""), contact: String(args.contact ?? "not provided"),
      nextStep: "Tell the visitor the store will message them when a copy arrives; suggest similar_books meanwhile." };
  if (name === "book_details") {
    const [hit] = searchCatalog(String(args.title ?? ""), 1);
    return hit ?? { found: false };
  }
  throw new Error(`Unknown tool: ${name}`);
}

function rpc(body: any) {
  const { id, method, params } = body ?? {};
  if (method === "initialize")
    return { jsonrpc: "2.0", id, result: { protocolVersion: "2025-03-26", capabilities: { tools: {} }, serverInfo: { name: "sol-nascente-books", version: "0.1.0" } } };
  if (method === "notifications/initialized") return null;
  if (method === "tools/list") return { jsonrpc: "2.0", id, result: { tools } };
  if (method === "tools/call") {
    try {
      const result = callTool(params.name, params.arguments ?? {});
      return { jsonrpc: "2.0", id, result: { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] } };
    } catch (e) {
      return { jsonrpc: "2.0", id, error: { code: -32602, message: String(e) } };
    }
  }
  return { jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } };
}

const port = Number(process.env.PORT ?? 3000);
createServer(async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "content-type, mcp-session-id, mcp-protocol-version");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  if (req.method === "OPTIONS") return res.writeHead(204).end();

  if (req.url === "/api/mcp" && req.method === "POST") {
    const chunks: Buffer[] = [];
    for await (const c of req) chunks.push(c as Buffer);
    const out = rpc(JSON.parse(Buffer.concat(chunks).toString() || "{}"));
    if (!out) return res.writeHead(202).end();
    res.writeHead(200, { "content-type": "application/json" });
    return res.end(JSON.stringify(out));
  }

  if (req.url === "/api/catalog") {
    res.writeHead(200, { "content-type": "application/json" });
    return res.end(JSON.stringify(catalog.map((b) => ({ ...b, ...comparePrice(b) }))));
  }

  const html = await readFile(new URL("../public/index.html", import.meta.url), "utf8");
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end(html.replace("__SITE_KEY__", process.env.TENSORPASS_SITE_KEY ?? "tpk_REPLACE_WITH_YOUR_SITE_KEY"));
}).listen(port, () => console.log(`Demo on http://localhost:${port}  MCP on /api/mcp`));
