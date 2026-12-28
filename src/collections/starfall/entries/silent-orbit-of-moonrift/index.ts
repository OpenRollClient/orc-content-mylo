import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "094",
  name: {
    en: "Silent Orbit of Moonrift",
    es: "Órbita silenciosa de Grietaluna",
    de: "Stille Umlaufbahn von Mondspalt",
    fr: "Orbite silencieuse de Faille-Lune",
    zh: "月隙峡的寂静星轨",
    jp: "月裂きの峡谷の静寂の軌道",
  },
  flavor: {
    en: "Half a dome hangs over the ravine. A black moon crosses the clock face.",
    es: "Media cúpula cuelga sobre el barranco. Una luna negra cruza la esfera del reloj.",
    de: "Eine halbe Kuppel hängt über der Schlucht. Ein schwarzer Mond zieht über das Zifferblatt.",
    fr: "Une demi-coupole surplombe le ravin. Une lune noire traverse le cadran.",
    zh: "半座穹顶悬在深谷上方。一轮黑月掠过钟面。",
    jp: "谷の上に半壊した丸屋根が張り出す。黒い月が時計の文字盤を横切る。",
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
