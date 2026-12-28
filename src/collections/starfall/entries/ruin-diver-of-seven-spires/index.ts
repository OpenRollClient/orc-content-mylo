import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "168",
  name: {
    en: "Ruin Diver of Seven Spires",
    es: "Buceadora de ruinas de Siete Agujas",
    de: "Ruinentaucherin von Siebenspitz",
    fr: "Plongeuse des ruines de Sept-Flèches",
    zh: "七尖塔的遗迹潜探者",
    jp: "七つの尖塔の遺跡潜り",
  },
  flavor: {
    en: "Only six shadows cross the plaza. Her lamp burns even in the drowned archive.",
    es: "Solo seis sombras cruzan la plaza. Su lámpara arde incluso en el archivo sumergido.",
    de: "Nur sechs Schatten wandern über den Platz. Ihre Lampe brennt selbst im versunkenen Archiv.",
    fr: "Six ombres seulement traversent la place. Sa lampe brûle même dans les archives englouties.",
    zh: "广场上只掠过六道影子。她的灯在水下档案馆里依旧燃烧。",
    jp: "広場を横切る影は六つしかない。水没した書庫でも彼女の灯は消えない。",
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
