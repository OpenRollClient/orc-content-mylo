import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "027",
  name: {
    en: "Borrowed Breath of Reedspire",
    es: "Aliento prestado de Torrejunco",
    de: "Geborgter Atem von Schilfturm",
    fr: "Souffle emprunté de Tour-Roseau",
    zh: "芦苇塔的借息术",
    jp: "葦の塔の借りた息",
  },
  flavor: {
    en: "Herons nest above the flood line. Two hearts share one breath.",
    es: "Las garzas anidan sobre la marca de la crecida. Dos corazones comparten un aliento.",
    de: "Reiher nisten über der Hochwassermarke. Zwei Herzen teilen einen Atemzug.",
    fr: "Les hérons nichent au-dessus du niveau des crues. Deux cœurs partagent un souffle.",
    zh: "苍鹭在洪痕上方筑巢。两颗心共用一口气。",
    jp: "水の跡より高く、サギが巣を編む。二つの心臓が一息を分け合う。",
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
          amount: 2,
          fromZones: "castle",
        },
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
  ],
  abilityFamilies: ["draw", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
