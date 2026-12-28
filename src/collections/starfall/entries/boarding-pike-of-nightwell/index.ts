import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "031",
  name: {
    en: "Boarding Pike of Nightwell",
    es: "Pica de abordaje de Pozonoche",
    de: "Enterspieß von Nachtbrunn",
    fr: "Pique d’abordage de Puits-de-Nuit",
    zh: "夜井的登船长矛",
    jp: "夜の井戸の斬り込み槍",
  },
  flavor: {
    en: "Stars shine in the well at noon. Star iron glints at the tip.",
    es: "Las estrellas brillan en el pozo a mediodía. El hierro estelar reluce en la punta.",
    de: "Mittags leuchten Sterne im Brunnen. An der Spitze blitzt Sterneneisen.",
    fr: "À midi, des étoiles brillent dans le puits. Du fer stellaire brille à la pointe.",
    zh: "正午，井中仍有星光。矛尖闪着星铁的寒光。",
    jp: "真昼でも井戸の中に星が光る。穂先で星の鉄がきらめく。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "weapon",
  cost: 2,
  behavior: [
    {
      trigger: "bearer-attack",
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
  abilityFamilies: ["draw", "weapon-attachment", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
