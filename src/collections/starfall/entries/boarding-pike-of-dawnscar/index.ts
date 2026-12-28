import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "159",
  name: {
    en: "Boarding Pike of Dawnscar",
    es: "Pica de abordaje de Cicatriz del Alba",
    de: "Enterspieß von Morgennarbe",
    fr: "Pique d’abordage de Cicatrice du Jour",
    zh: "晓痕谷的登船长矛",
    jp: "暁の傷跡の斬り込み槍",
  },
  flavor: {
    en: "The crater still glows before sunrise. Star iron glints at the tip.",
    es: "El cráter aún brilla antes del amanecer. El hierro estelar reluce en la punta.",
    de: "Vor Sonnenaufgang glüht der Krater noch immer. An der Spitze blitzt Sterneneisen.",
    fr: "Le cratère luit encore avant l’aube. Du fer stellaire brille à la pointe.",
    zh: "日出前，陨坑仍泛着微光。矛尖闪着星铁的寒光。",
    jp: "日の出前には今も隕石孔が光る。穂先で星の鉄がきらめく。",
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
  cost: 2,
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
      trigger: "bearer-attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-bearer-force",
          amount: 1,
          duration: "turn",
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force", "weapon-attachment", "generate-resource"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
