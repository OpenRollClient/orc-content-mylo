import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "104",
  name: {
    en: "Ruin Diver of Brassfall",
    es: "Buceadora de ruinas de Salto de Latón",
    de: "Ruinentaucherin von Messingfall",
    fr: "Plongeuse des ruines de Chute-de-Laiton",
    zh: "黄铜瀑的遗迹潜探者",
    jp: "真鍮の滝の遺跡潜り",
  },
  flavor: {
    en: "Broken clockwork clogs the waterfall. Her lamp burns even in the drowned archive.",
    es: "Engranajes rotos atascan la cascada. Su lámpara arde incluso en el archivo sumergido.",
    de: "Zerbrochene Zahnräder stauen den Wasserfall. Ihre Lampe brennt selbst im versunkenen Archiv.",
    fr: "Des rouages brisés obstruent la cascade. Sa lampe brûle même dans les archives englouties.",
    zh: "破碎的齿轮堵住了瀑布。她的灯在水下档案馆里依旧燃烧。",
    jp: "壊れた歯車が滝の流れをせき止める。水没した書庫でも彼女の灯は消えない。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "titan",
  printedKeywords: [],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 3,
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
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 2,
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
        condition: "self-if-alone",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
