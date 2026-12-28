import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "106",
  name: {
    en: "Star Cartographer of Brassfall",
    es: "Cartógrafo estelar de Salto de Latón",
    de: "Sternenkartograf von Messingfall",
    fr: "Cartographe stellaire de Chute-de-Laiton",
    zh: "黄铜瀑的星图绘师",
    jp: "真鍮の滝の星図師",
  },
  flavor: {
    en: "Broken clockwork clogs the waterfall. He leaves a blank for the missing sun.",
    es: "Engranajes rotos atascan la cascada. Deja un espacio para el sol perdido.",
    de: "Zerbrochene Zahnräder stauen den Wasserfall. Für die verschwundene Sonne lässt er eine Lücke.",
    fr: "Des rouages brisés obstruent la cascade. Il laisse un blanc pour le soleil disparu.",
    zh: "破碎的齿轮堵住了瀑布。他为失踪的太阳留了一块空白。",
    jp: "壊れた歯車が滝の流れをせき止める。消えた太陽のために余白を残す。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "eternal",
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
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "other-own-lineage",
        lineage: "eternal",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;
