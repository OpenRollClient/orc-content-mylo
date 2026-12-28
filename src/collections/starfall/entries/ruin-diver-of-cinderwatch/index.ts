import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "040",
  name: {
    en: "Ruin Diver of Cinderwatch",
    es: "Buceadora de ruinas de Vigía Gris",
    de: "Ruinentaucherin von Aschenwacht",
    fr: "Plongeuse des ruines de Guet-de-Cendre",
    zh: "烬望台的遗迹潜探者",
    jp: "灰の見張り台の遺跡潜り",
  },
  flavor: {
    en: "Ash fills the old telescope. Her lamp burns even in the drowned archive.",
    es: "La ceniza llena el viejo telescopio. Su lámpara arde incluso en el archivo sumergido.",
    de: "Das alte Fernrohr ist voller Asche. Ihre Lampe brennt selbst im versunkenen Archiv.",
    fr: "Le vieux télescope est plein de cendres. Sa lampe brûle même dans les archives englouties.",
    zh: "旧望远镜里积满了灰烬。她的灯在水下档案馆里依旧燃烧。",
    jp: "古い望遠鏡には灰が詰まっている。水没した書庫でも彼女の灯は消えない。",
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
          amount: 2,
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
