import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "036",
  name: {
    en: "Deep Diver of Silverwake",
    es: "Buzo del abismo de Surcoplata",
    de: "Tiefentaucher von Silberwasser",
    fr: "Plongeur des abysses de Sillage-d’Argent",
    zh: "银波湾的深潜者",
    jp: "銀波の入江の深淵の潜り手",
  },
  flavor: {
    en: "Oars write silver across the dark. A single tug means home.",
    es: "Los remos trazan plata en la oscuridad. Un tirón significa volver a casa.",
    de: "Ruder zeichnen Silber ins Dunkel. Ein Ruck heißt Heimkehr.",
    fr: "Les rames tracent des traits d’argent dans le noir. Une secousse signifie le retour.",
    zh: "船桨在夜色里划出银痕。拉一下绳子，就是回家。",
    jp: "櫂が闇に銀の筋を引く。綱を一度引けば帰還の合図だ。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "defender",
  printedKeywords: [],
  force: 2,
  rarity: "courtier",
  kind: "ally",
  cost: 2,
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "modify-force"],
  abilityNotes: [],
  rules: {
    forceModifiers: [
      {
        condition: "self-with-weapon",
        amount: 1,
        lineage: "none",
      },
    ],
  },
} satisfies IMythosOriginalEntry;
