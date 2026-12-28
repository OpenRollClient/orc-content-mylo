import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "024",
  name: {
    en: "Star Mapper of Reedspire",
    es: "Cartógrafa estelar de Torrejunco",
    de: "Sternenkartografin von Schilfturm",
    fr: "Cartographe céleste de Tour-Roseau",
    zh: "芦苇塔的星图师",
    jp: "葦の塔の星図描き",
  },
  flavor: {
    en: "Herons nest above the flood line. The stars below are older.",
    es: "Las garzas anidan sobre la marca de la crecida. Las estrellas de abajo son más antiguas.",
    de: "Reiher nisten über der Hochwassermarke. Die Sterne in der Tiefe sind älter.",
    fr: "Les hérons nichent au-dessus du niveau des crues. Les étoiles d’en bas sont plus anciennes.",
    zh: "苍鹭在洪痕上方筑巢。水下的星辰更为古老。",
    jp: "水の跡より高く、サギが巣を編む。水底の星のほうが古い。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 3,
  rarity: "courtier",
  kind: "ally",
  cost: 4,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 2,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["generate-resource", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "self-if-alone",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
