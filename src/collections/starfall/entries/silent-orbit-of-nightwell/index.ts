import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "030",
  name: {
    en: "Silent Orbit of Nightwell",
    es: "Órbita silenciosa de Pozonoche",
    de: "Stille Umlaufbahn von Nachtbrunn",
    fr: "Orbite silencieuse de Puits-de-Nuit",
    zh: "夜井的寂静星轨",
    jp: "夜の井戸の静寂の軌道",
  },
  flavor: {
    en: "Stars shine in the well at noon. A black moon crosses the clock face.",
    es: "Las estrellas brillan en el pozo a mediodía. Una luna negra cruza la esfera del reloj.",
    de: "Mittags leuchten Sterne im Brunnen. Ein schwarzer Mond zieht über das Zifferblatt.",
    fr: "À midi, des étoiles brillent dans le puits. Une lune noire traverse le cadran.",
    zh: "正午，井中仍有星光。一轮黑月掠过钟面。",
    jp: "真昼でも井戸の中に星が光る。黒い月が時計の文字盤を横切る。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "royal",
  kind: "talisman",
  cost: 4,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "draw",
          amount: 3,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 2,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Talisman"],
        },
      ],
    },
  ],
  abilityFamilies: [
    "mill",
    "draw",
    "damage-or-reflection",
    "generate-resource",
  ],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
