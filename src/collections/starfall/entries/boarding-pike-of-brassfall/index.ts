import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "111",
  name: {
    en: "Boarding Pike of Brassfall",
    es: "Pica de abordaje de Salto de Latón",
    de: "Enterspieß von Messingfall",
    fr: "Pique d’abordage de Chute-de-Laiton",
    zh: "黄铜瀑的登船长矛",
    jp: "真鍮の滝の斬り込み槍",
  },
  flavor: {
    en: "Broken clockwork clogs the waterfall. Star iron glints at the tip.",
    es: "Engranajes rotos atascan la cascada. El hierro estelar reluce en la punta.",
    de: "Zerbrochene Zahnräder stauen den Wasserfall. An der Spitze blitzt Sterneneisen.",
    fr: "Des rouages brisés obstruent la cascade. Du fer stellaire brille à la pointe.",
    zh: "破碎的齿轮堵住了瀑布。矛尖闪着星铁的寒光。",
    jp: "壊れた歯車が滝の流れをせき止める。穂先で星の鉄がきらめく。",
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
          restrictedKindFlags: ["Talisman"],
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
        amount: 2,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
