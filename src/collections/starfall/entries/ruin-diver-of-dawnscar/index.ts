import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "152",
  name: {
    en: "Ruin Diver of Dawnscar",
    es: "Buceadora de ruinas de Cicatriz del Alba",
    de: "Ruinentaucherin von Morgennarbe",
    fr: "Plongeuse des ruines de Cicatrice du Jour",
    zh: "晓痕谷的遗迹潜探者",
    jp: "暁の傷跡の遺跡潜り",
  },
  flavor: {
    en: "The crater still glows before sunrise. Her lamp burns even in the drowned archive.",
    es: "El cráter aún brilla antes del amanecer. Su lámpara arde incluso en el archivo sumergido.",
    de: "Vor Sonnenaufgang glüht der Krater noch immer. Ihre Lampe brennt selbst im versunkenen Archiv.",
    fr: "Le cratère luit encore avant l’aube. Sa lampe brûle même dans les archives englouties.",
    zh: "日出前，陨坑仍泛着微光。她的灯在水下档案馆里依旧燃烧。",
    jp: "日の出前には今も隕石孔が光る。水没した書庫でも彼女の灯は消えない。",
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
