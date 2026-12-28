import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "120",
  name: {
    en: "Ruin Diver of Vesper Quay",
    es: "Buceadora de ruinas de Muelle Vespertino",
    de: "Ruinentaucherin von Abendkai",
    fr: "Plongeuse des ruines de Quai du Soir",
    zh: "暮光码头的遗迹潜探者",
    jp: "夕暮れの埠頭の遺跡潜り",
  },
  flavor: {
    en: "The last ships dock above the clouds. Her lamp burns even in the drowned archive.",
    es: "Las últimas naves atracan sobre las nubes. Su lámpara arde incluso en el archivo sumergido.",
    de: "Die letzten Schiffe legen über den Wolken an. Ihre Lampe brennt selbst im versunkenen Archiv.",
    fr: "Les derniers navires accostent au-dessus des nuages. Sa lampe brûle même dans les archives englouties.",
    zh: "末班船停靠在云层之上。她的灯在水下档案馆里依旧燃烧。",
    jp: "最終便は雲の上に着く。水没した書庫でも彼女の灯は消えない。",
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
          kind: "draw",
          amount: 1,
          fromZones: "castle",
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
  abilityFamilies: ["draw", "modify-force"],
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
