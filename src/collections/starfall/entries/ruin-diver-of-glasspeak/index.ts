import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "008",
  name: {
    en: "Ruin Diver of Glasspeak",
    es: "Buceadora de ruinas de Picocristal",
    de: "Ruinentaucherin von Glasgipfel",
    fr: "Plongeuse des ruines de Pic-de-Verre",
    zh: "琉璃峰的遗迹潜探者",
    jp: "硝子峰の遺跡潜り",
  },
  flavor: {
    en: "The summit was once a lens. Her lamp burns even in the drowned archive.",
    es: "La cima fue una lente. Su lámpara arde incluso en el archivo sumergido.",
    de: "Der Gipfel war einst eine Linse. Ihre Lampe brennt selbst im versunkenen Archiv.",
    fr: "Le sommet était jadis une lentille. Sa lampe brûle même dans les archives englouties.",
    zh: "山巅曾是一枚透镜。她的灯在水下档案馆里依旧燃烧。",
    jp: "山頂はかつて一枚のレンズだった。水没した書庫でも彼女の灯は消えない。",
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
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Talisman"],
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
  abilityFamilies: ["generate-resource", "modify-force"],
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
