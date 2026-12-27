import { test } from "node:test";
import assert from "node:assert";
import { comparePrice, searchCatalog } from "../src/catalog.ts";

test("search finds Machado without accents", () => {
  assert.equal(searchCatalog("dom casmurro")[0]?.id, "dom-casmurro");
});
test("compare_price reports real savings", () => {
  const c = comparePrice(searchCatalog("Código Limpo")[0]);
  assert.ok(c.youSavePercent >= 50 && c.ourPriceBRL < c.typicalNewPriceBRL);
});

import { giftFinder, recommend, similarBooks, tradeInEstimate } from "../src/catalog.ts";
test("recommend respects budget", () => {
  assert.ok(recommend({ budgetBRL: 20 }).every((r) => r.ourPriceBRL <= 20));
});
test("similar and gift and trade-in work", () => {
  assert.ok(similarBooks("Dom Casmurro").length > 0);
  assert.ok(giftFinder({ budgetBRL: 50, forWhom: "meu filho" }).length > 0);
  assert.ok(tradeInEstimate("Dom Casmurro").estimatedOfferBRL[1] > 0);
});
