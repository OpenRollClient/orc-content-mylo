import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "048",
  name: {
    en: "Mother Tree of Plumhollow",
    es: "Árbol madre de Ciruelabaja",
    de: "Mutterbaum von Pflaumengrund",
    fr: "Arbre-mère de Valprune",
    zh: "梅谷的母树",
    jp: "梅の谷の母なる樹",
  },
  flavor: {
    en: "A single plum tree shades the market. The city follows its eldest root.",
    es: "Un solo ciruelo da sombra al mercado. La ciudad sigue a su raíz más antigua.",
    de: "Ein einziger Pflaumenbaum beschattet den Markt. Die Stadt folgt seiner ältesten Wurzel.",
    fr: "Un seul prunier ombrage le marché. La cité suit sa plus vieille racine.",
    zh: "一株梅树为整座集市遮阴。整座城跟随它最古老的根前行。",
    jp: "一本の梅の木が市場をすっぽり覆う。都はその最古の根を追って歩く。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "totem",
  cost: 2,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["generate-resource", "damage-or-reflection", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
