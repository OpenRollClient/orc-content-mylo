import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "042",
  name: {
    en: "Star Cartographer of Cinderwatch",
    es: "Cartógrafo estelar de Vigía Gris",
    de: "Sternenkartograf von Aschenwacht",
    fr: "Cartographe stellaire de Guet-de-Cendre",
    zh: "烬望台的星图绘师",
    jp: "灰の見張り台の星図師",
  },
  flavor: {
    en: "Ash fills the old telescope. He leaves a blank for the missing sun.",
    es: "La ceniza llena el viejo telescopio. Deja un espacio para el sol perdido.",
    de: "Das alte Fernrohr ist voller Asche. Für die verschwundene Sonne lässt er eine Lücke.",
    fr: "Le vieux télescope est plein de cendres. Il laisse un blanc pour le soleil disparu.",
    zh: "旧望远镜里积满了灰烬。他为失踪的太阳留了一块空白。",
    jp: "古い望遠鏡には灰が詰まっている。消えた太陽のために余白を残す。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "hero",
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
          kind: "draw",
          amount: 1,
          fromZones: "castle",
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
  abilityFamilies: ["draw", "modify-force"],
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
