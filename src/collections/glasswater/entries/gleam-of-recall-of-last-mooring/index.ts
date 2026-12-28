import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "172",
  name: {
    en: "Gleam of Recall of Last Mooring",
    es: "Destello del recuerdo de Puerto Postrero",
    de: "Erinnerungsschimmer von Endhafen",
    fr: "Lueur du souvenir de Dernière Amarre",
    zh: "终泊港的忆光术",
    jp: "果ての船着場の追憶のきらめき",
  },
  flavor: {
    en: "Every rope bears a family knot. An old kitchen fills with sunlight.",
    es: "Cada cabo lleva el nudo de una familia. Una cocina de antaño se llena de sol.",
    de: "Jedes Tau trägt den Knoten einer Familie. Sonnenlicht flutet eine Küche aus Kindertagen.",
    fr: "Chaque corde porte le nœud d’une famille. Le soleil envahit une cuisine d’autrefois.",
    zh: "每根缆绳都系着一家的绳结。阳光洒满了记忆里的厨房。",
    jp: "係留索の結び方は家ごとに違う。懐かしい台所に日が差す。",
  },
  source: {
    collection: "glasswater",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "talisman",
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 3,
        },
        {
          kind: "generate-gold",
          amount: 2,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
  ],
  abilityFamilies: ["damage-or-reflection", "generate-resource"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
