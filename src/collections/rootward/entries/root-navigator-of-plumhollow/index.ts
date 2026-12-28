import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "036",
  name: {
    en: "Root Navigator of Plumhollow",
    es: "Guía de raíces de Ciruelabaja",
    de: "Wurzellotse von Pflaumengrund",
    fr: "Pilote des racines de Valprune",
    zh: "梅谷的引根师",
    jp: "梅の谷の根の水先案内人",
  },
  flavor: {
    en: "A single plum tree shades the market. He steers by tapping the oldest root.",
    es: "Un solo ciruelo da sombra al mercado. Marca el rumbo con golpes en la raíz más vieja.",
    de: "Ein einziger Pflaumenbaum beschattet den Markt. Er klopft den Kurs auf die älteste Wurzel.",
    fr: "Un seul prunier ombrage le marché. Il indique le cap en tapotant la plus vieille racine.",
    zh: "一株梅树为整座集市遮阴。他轻叩最老的树根，为城指路。",
    jp: "一本の梅の木が市場をすっぽり覆う。最古の根を叩いて進路を伝える。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: [],
  force: 1,
  rarity: "courtier",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
          duration: "turn",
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
  abilityFamilies: ["modify-force", "draw"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "self-with-weapon",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
