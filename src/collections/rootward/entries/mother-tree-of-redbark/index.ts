import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "096",
  name: {
    en: "Mother Tree of Redbark",
    es: "Árbol madre de Cortezaroja",
    de: "Mutterbaum von Rotrinde",
    fr: "Arbre-mère de Rouge-Écorce",
    zh: "赤皮村的母树",
    jp: "赤樹の村の母なる樹",
  },
  flavor: {
    en: "The infirmary smells of hot resin. The city follows its eldest root.",
    es: "La enfermería huele a resina caliente. La ciudad sigue a su raíz más antigua.",
    de: "Die Krankenstube duftet nach warmem Harz. Die Stadt folgt seiner ältesten Wurzel.",
    fr: "L’infirmerie sent la résine chaude. La cité suit sa plus vieille racine.",
    zh: "医舍里弥漫着热树脂的清香。整座城跟随它最古老的根前行。",
    jp: "療養所には温めた樹脂の香りが漂う。都はその最古の根を追って歩く。",
  },
  source: {
    collection: "rootward",
    origin: "mythos-original",
  },
  lineage: "none",
  printedKeywords: [],
  force: null,
  rarity: "courtier",
  kind: "totem",
  cost: 3,
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "generate-gold",
          amount: 1,
          restrictedKindFlags: ["Totem"],
        },
      ],
    },
    {
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "mill-self",
          amount: 1,
        },
        {
          kind: "mill-opponent",
          amount: 3,
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["generate-resource", "mill", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
