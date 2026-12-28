import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "022",
  name: {
    en: "Rescue Otter of Reedspire",
    es: "Nutria de rescate de Torrejunco",
    de: "Rettungsotter von Schilfturm",
    fr: "Loutre de sauvetage de Tour-Roseau",
    zh: "芦苇塔的救援水獭",
    jp: "葦の塔の救助カワウソ",
  },
  flavor: {
    en: "Herons nest above the flood line. Small teeth hold the lifeline fast.",
    es: "Las garzas anidan sobre la marca de la crecida. Dientes pequeños sujetan la cuerda de rescate.",
    de: "Reiher nisten über der Hochwassermarke. Kleine Zähne halten die Rettungsleine fest.",
    fr: "Les hérons nichent au-dessus du niveau des crues. De petites dents agrippent la corde de secours.",
    zh: "苍鹭在洪痕上方筑巢。小小的牙齿紧咬救生绳。",
    jp: "水の跡より高く、サギが巣を編む。小さな歯が命綱を離さない。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: [],
  force: 2,
  rarity: "vassal",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "activate",
      goldCost: 1,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
