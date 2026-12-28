import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "095",
  name: {
    en: "Boarding Pike of Moonrift",
    es: "Pica de abordaje de Grietaluna",
    de: "Enterspieß von Mondspalt",
    fr: "Pique d’abordage de Faille-Lune",
    zh: "月隙峡的登船长矛",
    jp: "月裂きの峡谷の斬り込み槍",
  },
  flavor: {
    en: "Half a dome hangs over the ravine. Star iron glints at the tip.",
    es: "Media cúpula cuelga sobre el barranco. El hierro estelar reluce en la punta.",
    de: "Eine halbe Kuppel hängt über der Schlucht. An der Spitze blitzt Sterneneisen.",
    fr: "Une demi-coupole surplombe le ravin. Du fer stellaire brille à la pointe.",
    zh: "半座穹顶悬在深谷上方。矛尖闪着星铁的寒光。",
    jp: "谷の上に半壊した丸屋根が張り出す。穂先で星の鉄がきらめく。",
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
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "mill-opponent",
          amount: 2,
        },
      ],
    },
  ],
  abilityFamilies: [
    "weapon-attachment",
    "modify-force",
    "mill",
    "damage-or-reflection",
  ],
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
