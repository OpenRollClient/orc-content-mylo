import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "020",
  name: {
    en: "Deep Diver of Reedspire",
    es: "Buzo del abismo de Torrejunco",
    de: "Tiefentaucher von Schilfturm",
    fr: "Plongeur des abysses de Tour-Roseau",
    zh: "芦苇塔的深潜者",
    jp: "葦の塔の深淵の潜り手",
  },
  flavor: {
    en: "Herons nest above the flood line. A single tug means home.",
    es: "Las garzas anidan sobre la marca de la crecida. Un tirón significa volver a casa.",
    de: "Reiher nisten über der Hochwassermarke. Ein Ruck heißt Heimkehr.",
    fr: "Les hérons nichent au-dessus du niveau des crues. Une secousse signifie le retour.",
    zh: "苍鹭在洪痕上方筑巢。拉一下绳子，就是回家。",
    jp: "水の跡より高く、サギが巣を編む。綱を一度引けば帰還の合図だ。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: ["Fury"],
  force: 1,
  rarity: "courtier",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "attack-or-block"],
  abilityNotes: [],
  rules: {
    flags: ["AttackOnEntry"],
  },
} satisfies IMythosOriginalEntry;
