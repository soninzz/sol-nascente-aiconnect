# Sol Nascente Books × AI Connect — a real-store MCP demo

A used bookstore in Londrina, Brazil, answering visitors with **their own** AI account through [AI Connect](https://github.com/tensorpass/aiconnect), backed by a small MCP server that exposes the store's real catalog logic.

Ask the chat things a real customer asks:

- "Do you have Dom Casmurro? Is it cheaper here than in other stores?"
- "Is it worth buying Clean Code here, or new?"
- "What are your best technology deals right now?"

The visitor's model decides when to call the tools; the store pays no tokens.

## Tools (`POST /api/mcp`, JSON-RPC 2.0)

| Tool | What it does |
|---|---|
| `search_books` | Title/author/genre search with price (BRL), condition, stock |
| `compare_price` | Our used price vs. the typical new-copy price at large Brazilian retailers: savings in BRL and %, condition, stock, verdict |
| `best_deals` | Biggest discounts vs. new, optionally by genre |
| `book_details` | Edition year, pages, condition notes, stock, prices |
| `reserve_book` | Add to cart: reserves a copy, decrements stock, returns reservation code + WhatsApp confirmation link |
| `purchase_link` | Direct buy link (WhatsApp, prefilled with title and price) |
| `recommend_books` | By budget, genre or mood |
| `gift_finder` | Gift picks by budget/profile, with condition warnings |
| `similar_books` | Same author/genre alternatives in stock |
| `trade_in_estimate` | What the store pays to buy the visitor's used book |
| `join_waitlist` | Waitlist for out-of-stock titles |
| `store_info` | Hours, pickup, shipping, payment |

The system prompt instructs the model to never invent price/stock, to answer "is it worth it?" with the actual numbers, and to be honest when the saving is small or the copy has wear marks.

## Run

TENSORPASS_SITE_KEY=tpk_... npm start
npm test

Node ≥ 22, zero dependencies. The catalog in `src/catalog.ts` is a sample modeled on the store; swap it for a live feed and the tools stay the same.

## Why

AI Connect's examples are toy shops. This is the same integration against a real retailer's questions — price comparison against other stores is the question every used-bookstore visitor actually asks, and it only works if the model can call a tool that knows both prices.
