import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "015",
  name: {
    en: "Boarding Pike of Glasspeak",
    es: "Pica de abordaje de Picocristal",
    de: "Enterspieß von Glasgipfel",
    fr: "Pique d’abordage de Pic-de-Verre",
    zh: "琉璃峰的登船长矛",
    jp: "硝子峰の斬り込み槍",
  },
  flavor: {
    en: "The summit was once a lens. Star iron glints at the tip.",
    es: "La cima fue una lente. El hierro estelar reluce en la punta.",
    de: "Der Gipfel war einst eine Linse. An der Spitze blitzt Sterneneisen.",
    fr: "Le sommet était jadis une lentille. Du fer stellaire brille à la pointe.",
    zh: "山巅曾是一枚透镜。矛尖闪着星铁的寒光。",
    jp: "山頂はかつて一枚のレンズだった。穂先で星の鉄がきらめく。",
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
