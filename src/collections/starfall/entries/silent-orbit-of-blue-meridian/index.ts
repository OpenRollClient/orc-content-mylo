import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "062",
  name: {
    en: "Silent Orbit of Blue Meridian",
    es: "Órbita silenciosa de Meridiano Azul",
    de: "Stille Umlaufbahn von Blaumeridian",
    fr: "Orbite silencieuse de Méridien Bleu",
    zh: "蓝子午线的寂静星轨",
    jp: "青の子午線の静寂の軌道",
  },
  flavor: {
    en: "A cobalt line divides the ruins. A black moon crosses the clock face.",
    es: "Una línea de cobalto divide las ruinas. Una luna negra cruza la esfera del reloj.",
    de: "Eine kobaltblaue Linie teilt die Ruinen. Ein schwarzer Mond zieht über das Zifferblatt.",
    fr: "Un trait bleu cobalt divise les ruines. Une lune noire traverse le cadran.",
    zh: "一道钴蓝色的线横贯废墟。一轮黑月掠过钟面。",
    jp: "瑠璃色の線が廃墟を二分する。黒い月が時計の文字盤を横切る。",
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
          amount: 1,
        },
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
        {
          kind: "mill-opponent",
          amount: 2,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Totem"],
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
