import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "030",
  name: {
    en: "Homeward Call of Reedspire",
    es: "Llamado del hogar de Torrejunco",
    de: "Heimatruf von Schilfturm",
    fr: "Appel du foyer de Tour-Roseau",
    zh: "芦苇塔的归家咒",
    jp: "葦の塔の帰郷の呼び声",
  },
  flavor: {
    en: "Herons nest above the flood line. A familiar whistle crosses the water.",
    es: "Las garzas anidan sobre la marca de la crecida. Un silbido familiar cruza el agua.",
    de: "Reiher nisten über der Hochwassermarke. Ein vertrauter Pfiff klingt übers Wasser.",
    fr: "Les hérons nichent au-dessus du niveau des crues. Un sifflement familier traverse les eaux.",
    zh: "苍鹭在洪痕上方筑巢。熟悉的口哨声掠过水面。",
    jp: "水の跡より高く、サギが巣を編む。懐かしい口笛が水面を渡る。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "royal",
  kind: "talisman",
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 3,
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
