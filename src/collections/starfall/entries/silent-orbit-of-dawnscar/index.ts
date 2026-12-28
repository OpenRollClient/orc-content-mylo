import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "158",
  name: {
    en: "Silent Orbit of Dawnscar",
    es: "Órbita silenciosa de Cicatriz del Alba",
    de: "Stille Umlaufbahn von Morgennarbe",
    fr: "Orbite silencieuse de Cicatrice du Jour",
    zh: "晓痕谷的寂静星轨",
    jp: "暁の傷跡の静寂の軌道",
  },
  flavor: {
    en: "The crater still glows before sunrise. A black moon crosses the clock face.",
    es: "El cráter aún brilla antes del amanecer. Una luna negra cruza la esfera del reloj.",
    de: "Vor Sonnenaufgang glüht der Krater noch immer. Ein schwarzer Mond zieht über das Zifferblatt.",
    fr: "Le cratère luit encore avant l’aube. Une lune noire traverse le cadran.",
    zh: "日出前，陨坑仍泛着微光。一轮黑月掠过钟面。",
    jp: "日の出前には今も隕石孔が光る。黒い月が時計の文字盤を横切る。",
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
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 2,
        },
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 3,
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
