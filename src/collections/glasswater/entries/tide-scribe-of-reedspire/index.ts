import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "021",
  name: {
    en: "Tide Scribe of Reedspire",
    es: "Escriba de mareas de Torrejunco",
    de: "Gezeitenschreiber von Schilfturm",
    fr: "Scribe des marées de Tour-Roseau",
    zh: "芦苇塔的记潮师",
    jp: "葦の塔の潮の書記",
  },
  flavor: {
    en: "Herons nest above the flood line. The ink dries only at sea.",
    es: "Las garzas anidan sobre la marca de la crecida. La tinta solo se seca en alta mar.",
    de: "Reiher nisten über der Hochwassermarke. Die Tinte trocknet nur auf See.",
    fr: "Les hérons nichent au-dessus du niveau des crues. L’encre ne sèche qu’en mer.",
    zh: "苍鹭在洪痕上方筑巢。墨迹只在海上才会干。",
    jp: "水の跡より高く、サギが巣を編む。墨が乾くのは海の上だけだ。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 3,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
