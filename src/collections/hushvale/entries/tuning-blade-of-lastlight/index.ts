import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "095",
  name: {
    en: "Tuning Blade of Lastlight",
    es: "Hoja de diapasón de Luz Postrera",
    de: "Stimmgabelklinge von Spätlicht",
    fr: "Lame-diapason de Clairsoir",
    zh: "余照台的音叉刃",
    jp: "残照台の音叉刀",
  },
  flavor: {
    en: "The last sun lingers on a single roof. The twin points sing a note apart.",
    es: "El último rayo se demora en un solo tejado. Las dos puntas cantan con un tono de diferencia.",
    de: "Ein letzter Sonnenstrahl verweilt auf einem einzigen Dach. Die Töne der beiden Spitzen liegen einen Ganzton auseinander.",
    fr: "Le dernier rayon s’attarde sur un seul toit. Les deux pointes chantent à un ton d’écart.",
    zh: "夕阳只留恋一处屋顶。两枚刃尖的鸣声相差一个全音。",
    jp: "夕日は一軒の屋根にだけ残る。二つの切っ先が全音違いで鳴る。",
  },
  source: {
    collection: "hushvale",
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
          restrictedKindFlags: ["Ally"],
        },
      ],
    },
    {
      trigger: "bearer-attack",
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
