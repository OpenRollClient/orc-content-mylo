import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "088",
  name: {
    en: "Ruin Diver of Moonrift",
    es: "Buceadora de ruinas de Grietaluna",
    de: "Ruinentaucherin von Mondspalt",
    fr: "Plongeuse des ruines de Faille-Lune",
    zh: "月隙峡的遗迹潜探者",
    jp: "月裂きの峡谷の遺跡潜り",
  },
  flavor: {
    en: "Half a dome hangs over the ravine. Her lamp burns even in the drowned archive.",
    es: "Media cúpula cuelga sobre el barranco. Su lámpara arde incluso en el archivo sumergido.",
    de: "Eine halbe Kuppel hängt über der Schlucht. Ihre Lampe brennt selbst im versunkenen Archiv.",
    fr: "Une demi-coupole surplombe le ravin. Sa lampe brûle même dans les archives englouties.",
    zh: "半座穹顶悬在深谷上方。她的灯在水下档案馆里依旧燃烧。",
    jp: "谷の上に半壊した丸屋根が張り出す。水没した書庫でも彼女の灯は消えない。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "eternal",
  printedKeywords: [],
  force: 4,
  rarity: "courtier",
  kind: "ally",
  cost: 5,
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
          amount: 1,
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
