import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "110",
  name: {
    en: "Silent Orbit of Brassfall",
    es: "Órbita silenciosa de Salto de Latón",
    de: "Stille Umlaufbahn von Messingfall",
    fr: "Orbite silencieuse de Chute-de-Laiton",
    zh: "黄铜瀑的寂静星轨",
    jp: "真鍮の滝の静寂の軌道",
  },
  flavor: {
    en: "Broken clockwork clogs the waterfall. A black moon crosses the clock face.",
    es: "Engranajes rotos atascan la cascada. Una luna negra cruza la esfera del reloj.",
    de: "Zerbrochene Zahnräder stauen den Wasserfall. Ein schwarzer Mond zieht über das Zifferblatt.",
    fr: "Des rouages brisés obstruent la cascade. Une lune noire traverse le cadran.",
    zh: "破碎的齿轮堵住了瀑布。一轮黑月掠过钟面。",
    jp: "壊れた歯車が滝の流れをせき止める。黒い月が時計の文字盤を横切る。",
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
          restrictedKindFlags: ["Ally"],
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
