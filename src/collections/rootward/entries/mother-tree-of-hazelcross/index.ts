import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "064",
  name: {
    en: "Mother Tree of Hazelcross",
    es: "Árbol madre de Cruceavellano",
    de: "Mutterbaum von Haselkreuz",
    fr: "Arbre-mère de Croix-Noisette",
    zh: "榛木关的母树",
    jp: "榛の辻の母なる樹",
  },
  flavor: {
    en: "Two roads cross on a living branch. The city follows its eldest root.",
    es: "Dos caminos se cruzan en una rama viva. La ciudad sigue a su raíz más antigua.",
    de: "Auf einem lebenden Ast kreuzen sich zwei Wege. Die Stadt folgt seiner ältesten Wurzel.",
    fr: "Deux chemins se croisent sur une branche vivante. La cité suit sa plus vieille racine.",
    zh: "两条路在活树枝上交会。整座城跟随它最古老的根前行。",
    jp: "生きた枝の上で二つの道が交わる。都はその最古の根を追って歩く。",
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
      trigger: "activate",
      goldCost: 2,
      operations: [
        {
          kind: "draw",
          amount: 2,
          fromZones: "castle",
        },
      ],
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["draw"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
