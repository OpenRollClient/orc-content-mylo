import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "142",
  name: {
    en: "Silent Orbit of Ghostcomb",
    es: "Órbita silenciosa de Cresta Fantasma",
    de: "Stille Umlaufbahn von Geisterkamm",
    fr: "Orbite silencieuse de Crête Fantôme",
    zh: "幽灵岭的寂静星轨",
    jp: "幻の尾根の静寂の軌道",
  },
  flavor: {
    en: "Wind whistles through a row of empty towers. A black moon crosses the clock face.",
    es: "El viento silba entre torres vacías. Una luna negra cruza la esfera del reloj.",
    de: "Der Wind pfeift durch leere Türme. Ein schwarzer Mond zieht über das Zifferblatt.",
    fr: "Le vent siffle entre les tours désertes. Une lune noire traverse le cadran.",
    zh: "风穿过一排空塔，发出长啸。一轮黑月掠过钟面。",
    jp: "無人の塔の間で風がうなる。黒い月が時計の文字盤を横切る。",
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
          amount: 1,
          restrictedKindFlags: ["Weapon"],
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
