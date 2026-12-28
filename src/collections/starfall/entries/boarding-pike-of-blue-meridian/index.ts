import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "063",
  name: {
    en: "Boarding Pike of Blue Meridian",
    es: "Pica de abordaje de Meridiano Azul",
    de: "Enterspieß von Blaumeridian",
    fr: "Pique d’abordage de Méridien Bleu",
    zh: "蓝子午线的登船长矛",
    jp: "青の子午線の斬り込み槍",
  },
  flavor: {
    en: "A cobalt line divides the ruins. Star iron glints at the tip.",
    es: "Una línea de cobalto divide las ruinas. El hierro estelar reluce en la punta.",
    de: "Eine kobaltblaue Linie teilt die Ruinen. An der Spitze blitzt Sterneneisen.",
    fr: "Un trait bleu cobalt divise les ruines. Du fer stellaire brille à la pointe.",
    zh: "一道钴蓝色的线横贯废墟。矛尖闪着星铁的寒光。",
    jp: "瑠璃色の線が廃墟を二分する。穂先で星の鉄がきらめく。",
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
  abilityFamilies: ["modify-force", "weapon-attachment"],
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
