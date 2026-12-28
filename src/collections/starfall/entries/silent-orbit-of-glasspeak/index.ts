import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "014",
  name: {
    en: "Silent Orbit of Glasspeak",
    es: "Órbita silenciosa de Picocristal",
    de: "Stille Umlaufbahn von Glasgipfel",
    fr: "Orbite silencieuse de Pic-de-Verre",
    zh: "琉璃峰的寂静星轨",
    jp: "硝子峰の静寂の軌道",
  },
  flavor: {
    en: "The summit was once a lens. A black moon crosses the clock face.",
    es: "La cima fue una lente. Una luna negra cruza la esfera del reloj.",
    de: "Der Gipfel war einst eine Linse. Ein schwarzer Mond zieht über das Zifferblatt.",
    fr: "Le sommet était jadis une lentille. Une lune noire traverse le cadran.",
    zh: "山巅曾是一枚透镜。一轮黑月掠过钟面。",
    jp: "山頂はかつて一枚のレンズだった。黒い月が時計の文字盤を横切る。",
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
