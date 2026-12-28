import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "024",
  name: {
    en: "Ruin Diver of Nightwell",
    es: "Buceadora de ruinas de Pozonoche",
    de: "Ruinentaucherin von Nachtbrunn",
    fr: "Plongeuse des ruines de Puits-de-Nuit",
    zh: "夜井的遗迹潜探者",
    jp: "夜の井戸の遺跡潜り",
  },
  flavor: {
    en: "Stars shine in the well at noon. Her lamp burns even in the drowned archive.",
    es: "Las estrellas brillan en el pozo a mediodía. Su lámpara arde incluso en el archivo sumergido.",
    de: "Mittags leuchten Sterne im Brunnen. Ihre Lampe brennt selbst im versunkenen Archiv.",
    fr: "À midi, des étoiles brillent dans le puits. Sa lampe brûle même dans les archives englouties.",
    zh: "正午，井中仍有星光。她的灯在水下档案馆里依旧燃烧。",
    jp: "真昼でも井戸の中に星が光る。水没した書庫でも彼女の灯は消えない。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: [],
  force: 3,
  rarity: "courtier",
  kind: "ally",
  cost: 4,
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
        condition: "self-if-alone",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
