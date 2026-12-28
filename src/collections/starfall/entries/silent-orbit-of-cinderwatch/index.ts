import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "046",
  name: {
    en: "Silent Orbit of Cinderwatch",
    es: "Órbita silenciosa de Vigía Gris",
    de: "Stille Umlaufbahn von Aschenwacht",
    fr: "Orbite silencieuse de Guet-de-Cendre",
    zh: "烬望台的寂静星轨",
    jp: "灰の見張り台の静寂の軌道",
  },
  flavor: {
    en: "Ash fills the old telescope. A black moon crosses the clock face.",
    es: "La ceniza llena el viejo telescopio. Una luna negra cruza la esfera del reloj.",
    de: "Das alte Fernrohr ist voller Asche. Ein schwarzer Mond zieht über das Zifferblatt.",
    fr: "Le vieux télescope est plein de cendres. Une lune noire traverse le cadran.",
    zh: "旧望远镜里积满了灰烬。一轮黑月掠过钟面。",
    jp: "古い望遠鏡には灰が詰まっている。黒い月が時計の文字盤を横切る。",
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
  cost: 2,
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
          amount: 1,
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
