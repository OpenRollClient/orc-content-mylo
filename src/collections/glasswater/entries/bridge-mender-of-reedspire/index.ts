import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "026",
  name: {
    en: "Bridge Mender of Reedspire",
    es: "Reparador de puentes de Torrejunco",
    de: "Brückenbauer von Schilfturm",
    fr: "Raccommodeur de ponts de Tour-Roseau",
    zh: "芦苇塔的修桥匠",
    jp: "葦の塔の橋直し",
  },
  flavor: {
    en: "Herons nest above the flood line. Even a single plank can reunite families.",
    es: "Las garzas anidan sobre la marca de la crecida. Basta un tablón para reunir a una familia.",
    de: "Reiher nisten über der Hochwassermarke. Ein Brett kann Familien wieder vereinen.",
    fr: "Les hérons nichent au-dessus du niveau des crues. Une planche suffit parfois à réunir une famille.",
    zh: "苍鹭在洪痕上方筑巢。一块木板也能让家人团聚。",
    jp: "水の跡より高く、サギが巣を編む。板一枚で家族が再会することもある。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: [],
  force: 4,
  rarity: "royal",
  kind: "ally",
  cost: 5,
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
      trigger: "attack",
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
        condition: "other-own-lineage",
        lineage: "hero",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;
