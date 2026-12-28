import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "029",
  name: {
    en: "Veil of Rain of Reedspire",
    es: "Velo de lluvia de Torrejunco",
    de: "Regenschleier von Schilfturm",
    fr: "Voile de pluie de Tour-Roseau",
    zh: "芦苇塔的雨幕术",
    jp: "葦の塔の雨の帳",
  },
  flavor: {
    en: "Herons nest above the flood line. Raindrops blur the border between worlds.",
    es: "Las garzas anidan sobre la marca de la crecida. La lluvia desdibuja la frontera entre mundos.",
    de: "Reiher nisten über der Hochwassermarke. Regen verwischt die Grenze zwischen den Welten.",
    fr: "Les hérons nichent au-dessus du niveau des crues. La pluie brouille la frontière entre les mondes.",
    zh: "苍鹭在洪痕上方筑巢。雨滴模糊了两界的边界。",
    jp: "水の跡より高く、サギが巣を編む。雨粒が世界の境をぼかす。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "talisman",
  cost: 2,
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
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Weapon"],
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
