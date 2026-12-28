import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "037",
  name: {
    en: "Graft Keeper of Plumhollow",
    es: "Guardiana de injertos de Ciruelabaja",
    de: "Hüterin der Pfropfreiser von Pflaumengrund",
    fr: "Gardienne des greffes de Valprune",
    zh: "梅谷的护枝人",
    jp: "梅の谷の接ぎ穂の番人",
  },
  flavor: {
    en: "A single plum tree shades the market. She carries the last twig of a lost grove.",
    es: "Un solo ciruelo da sombra al mercado. Custodia la última ramita de un bosque perdido.",
    de: "Ein einziger Pflaumenbaum beschattet den Markt. Sie trägt den letzten Zweig eines verschwundenen Hains.",
    fr: "Un seul prunier ombrage le marché. Elle porte le dernier rameau d’un bosquet disparu.",
    zh: "一株梅树为整座集市遮阴。她随身带着故林仅存的一根嫩枝。",
    jp: "一本の梅の木が市場をすっぽり覆う。失われた森の最後の小枝を携えている。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
