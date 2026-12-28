import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "100",
  name: {
    en: "Deep Diver of Saltvault",
    es: "Buzo del abismo de Bóvedasal",
    de: "Tiefentaucher von Salzgewölbe",
    fr: "Plongeur des abysses de Voûte-Saline",
    zh: "盐窖的深潜者",
    jp: "塩の蔵の深淵の潜り手",
  },
  flavor: {
    en: "Names bloom in salt on the walls. A single tug means home.",
    es: "Brotan nombres de sal en los muros. Un tirón significa volver a casa.",
    de: "An den Wänden blühen Namen aus Salz. Ein Ruck heißt Heimkehr.",
    fr: "Des noms de sel fleurissent sur les murs. Une secousse signifie le retour.",
    zh: "盐花在墙上结成一个个名字。拉一下绳子，就是回家。",
    jp: "壁に塩が浮き、人の名を描く。綱を一度引けば帰還の合図だ。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "faerie",
  printedKeywords: [],
  force: 1,
  rarity: "courtier",
  kind: "ally",
  cost: 3,
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "increase-own-force",
          amount: 1,
          duration: "turn",
        },
      ],
    },
    {
      trigger: "destroyed",
      goldCost: 0,
      operations: [
        {
          kind: "draw",
          amount: 1,
          fromZones: "castle",
        },
      ],
    },
  ],
  abilityFamilies: ["modify-force", "draw"],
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
