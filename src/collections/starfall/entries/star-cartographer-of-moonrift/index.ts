import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "090",
  name: {
    en: "Star Cartographer of Moonrift",
    es: "Cartógrafo estelar de Grietaluna",
    de: "Sternenkartograf von Mondspalt",
    fr: "Cartographe stellaire de Faille-Lune",
    zh: "月隙峡的星图绘师",
    jp: "月裂きの峡谷の星図師",
  },
  flavor: {
    en: "Half a dome hangs over the ravine. He leaves a blank for the missing sun.",
    es: "Media cúpula cuelga sobre el barranco. Deja un espacio para el sol perdido.",
    de: "Eine halbe Kuppel hängt über der Schlucht. Für die verschwundene Sonne lässt er eine Lücke.",
    fr: "Une demi-coupole surplombe le ravin. Il laisse un blanc pour le soleil disparu.",
    zh: "半座穹顶悬在深谷上方。他为失踪的太阳留了一块空白。",
    jp: "谷の上に半壊した丸屋根が張り出す。消えた太陽のために余白を残す。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "hero",
  printedKeywords: [],
  force: 3,
  rarity: "royal",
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
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 3,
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
        condition: "other-own-lineage",
        lineage: "hero",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;
