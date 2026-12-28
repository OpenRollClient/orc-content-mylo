import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "010",
  name: {
    en: "Star Cartographer of Glasspeak",
    es: "Cartógrafo estelar de Picocristal",
    de: "Sternenkartograf von Glasgipfel",
    fr: "Cartographe stellaire de Pic-de-Verre",
    zh: "琉璃峰的星图绘师",
    jp: "硝子峰の星図師",
  },
  flavor: {
    en: "The summit was once a lens. He leaves a blank for the missing sun.",
    es: "La cima fue una lente. Deja un espacio para el sol perdido.",
    de: "Der Gipfel war einst eine Linse. Für die verschwundene Sonne lässt er eine Lücke.",
    fr: "Le sommet était jadis une lentille. Il laisse un blanc pour le soleil disparu.",
    zh: "山巅曾是一枚透镜。他为失踪的太阳留了一块空白。",
    jp: "山頂はかつて一枚のレンズだった。消えた太陽のために余白を残す。",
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
        condition: "other-own-lineage",
        lineage: "eternal",
        amount: 1,
      },
    ],
  },
} satisfies IMythosOriginalEntry;
