import type { IMythosOriginalEntry } from "../../../../types.ts";

export default {
  printingNumber: "016",
  name: {
    en: "Mother Tree of Bellpear",
    es: "Árbol madre de Peraclara",
    de: "Mutterbaum von Glockenbirn",
    fr: "Arbre-mère de Bellepoire",
    zh: "铃梨镇的母树",
    jp: "鐘梨の里の母なる樹",
  },
  flavor: {
    en: "The pears chime at every step. The city follows its eldest root.",
    es: "Las peras repican a cada paso. La ciudad sigue a su raíz más antigua.",
    de: "Bei jedem Schritt läuten die Birnen. Die Stadt folgt seiner ältesten Wurzel.",
    fr: "À chaque pas, les poires tintent. La cité suit sa plus vieille racine.",
    zh: "城每走一步，梨子便叮当作响。整座城跟随它最古老的根前行。",
    jp: "都が歩くたびに梨が鳴る。都はその最古の根を追って歩く。",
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
  cost: 2,
  behavior: [
    {
      trigger: "activate",
      goldCost: 1,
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
      usesPerTurn: 1,
    },
  ],
  abilityFamilies: ["mill", "damage-or-reflection"],
  abilityNotes: [],
} satisfies IMythosOriginalEntry;
