import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "032",
  name: {
    en: "Mother Tree of Rosethorn",
    es: "Árbol madre de Rosalzarza",
    de: "Mutterbaum von Rosendorn",
    fr: "Arbre-mère de Roncefleur",
    zh: "蔷棘堡的母树",
    jp: "茨の砦の母なる樹",
  },
  flavor: {
    en: "The watchtower blooms in winter. The city follows its eldest root.",
    es: "La atalaya florece en invierno. La ciudad sigue a su raíz más antigua.",
    de: "Der Wachturm blüht im Winter. Die Stadt folgt seiner ältesten Wurzel.",
    fr: "La tour de guet fleurit en hiver. La cité suit sa plus vieille racine.",
    zh: "望楼在严冬开花。整座城跟随它最古老的根前行。",
    jp: "冬になると物見塔に花が咲く。都はその最古の根を追って歩く。",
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
          kind: "draw",
          amount: 3,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["generate-resource", "mill", "draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
