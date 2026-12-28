import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "047",
  name: {
    en: "Boarding Pike of Cinderwatch",
    es: "Pica de abordaje de Vigía Gris",
    de: "Enterspieß von Aschenwacht",
    fr: "Pique d’abordage de Guet-de-Cendre",
    zh: "烬望台的登船长矛",
    jp: "灰の見張り台の斬り込み槍",
  },
  flavor: {
    en: "Ash fills the old telescope. Star iron glints at the tip.",
    es: "La ceniza llena el viejo telescopio. El hierro estelar reluce en la punta.",
    de: "Das alte Fernrohr ist voller Asche. An der Spitze blitzt Sterneneisen.",
    fr: "Le vieux télescope est plein de cendres. Du fer stellaire brille à la pointe.",
    zh: "旧望远镜里积满了灰烬。矛尖闪着星铁的寒光。",
    jp: "古い望遠鏡には灰が詰まっている。穂先で星の鉄がきらめく。",
  },
  source: {
    collection: "starfall",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "weapon",
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Weapon"],
        },
      ],
    },
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: [
    "weapon-attachment",
    "modify-force",
    "generate-resource",
    "damage-or-reflection",
  ],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 2,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
